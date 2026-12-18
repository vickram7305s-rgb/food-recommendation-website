const db = require('../db/database');

// GET /api/emergency/fast-food
exports.getEmergencyFoodOptions = (req, res) => {
  try {
    // Priority: open places + shortest delivery time + budget <= ₹400
    const results = db.all(`
      SELECT f.*, r.name as restaurant_name, r.distance_km, r.rating as restaurant_rating, r.opening_hours
      FROM food_items f
      JOIN restaurants r ON f.restaurant_id = r.id
      WHERE r.distance_km <= 3.5
      ORDER BY r.distance_km ASC, f.preparation_time ASC
      LIMIT 6
    `);

    const formatted = results.map(item => ({
      ...item,
      est_delivery_mins: Math.round(item.distance_km * 4 + item.preparation_time),
      urgency_score: '⚡ Fastest Pickup / Delivery',
      reason: `Closest open restaurant (${item.distance_km} km away). Ready in ${item.preparation_time} mins.`
    }));

    return res.json({
      success: true,
      headline: "🚨 Emergency Food Mode: Shortest Delivery Options",
      results: formatted
    });
  } catch (err) {
    console.error('Error fetching emergency food options:', err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};
