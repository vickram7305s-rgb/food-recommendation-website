const db = require('../db/database');
const crypto = require('crypto');

const waitlistController = {
  // GET /api/waitlist/restaurant/:id
  getRestaurantWaitlist: (req, res) => {
    try {
      const { id } = req.params;
      const waitlist = db.all(
        `SELECT * FROM waitlists WHERE restaurant_id = ? AND status = 'Waiting' ORDER BY created_at ASC`,
        [id]
      );

      const currentlyServingToken = 'A-11';
      const estimatedAvgWaitPerParty = 6; // 6 mins per party

      res.json({
        success: true,
        restaurant_id: id,
        currently_serving: currentlyServingToken,
        waiting_parties_count: waitlist.length,
        estimated_wait_mins: Math.max(5, waitlist.length * estimatedAvgWaitPerParty),
        data: waitlist
      });
    } catch (err) {
      console.error('Error fetching waitlist:', err);
      res.status(500).json({ success: false, error: err.message });
    }
  },

  // POST /api/waitlist/join
  joinWaitlist: (req, res) => {
    try {
      const { userId, restaurantId, partySize } = req.body;

      if (!restaurantId) {
        return res.status(400).json({ success: false, message: 'Restaurant ID is required.' });
      }

      const existingCount = db.get(
        `SELECT COUNT(*) as count FROM waitlists WHERE restaurant_id = ? AND status = 'Waiting'`,
        [restaurantId]
      );

      const count = existingCount ? existingCount.count : 0;
      const tokenNumber = `A-${12 + count}`;
      const id = crypto.randomUUID();
      const estMins = Math.max(8, (count + 1) * 6);

      db.run(
        `INSERT INTO waitlists (
          id, user_id, restaurant_id, party_size, estimated_wait_mins, status
        ) VALUES (?, ?, ?, ?, ?, ?)`,
        [id, userId || 'guest_user', restaurantId, parseInt(partySize || 2), estMins, 'Waiting']
      );

      res.status(201).json({
        success: true,
        message: 'Successfully joined table waitlist queue! 🎟️',
        data: {
          id,
          token_number: tokenNumber,
          party_size: partySize || 2,
          estimated_wait_mins: estMins,
          position: count + 1,
          status: 'Waiting'
        }
      });
    } catch (err) {
      console.error('Error joining waitlist:', err);
      res.status(500).json({ success: false, error: err.message });
    }
  }
};

module.exports = waitlistController;
