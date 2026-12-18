const db = require('../db/database');

// GET /api/swipes/cards
exports.getSwipeCards = (req, res) => {
  try {
    const foods = db.all(`
      SELECT f.*, r.name as restaurant_name, r.distance_km, r.rating as restaurant_rating
      FROM food_items f
      LEFT JOIN restaurants r ON f.restaurant_id = r.id
      LIMIT 20
    `);

    const formatted = foods.map(f => ({
      ...f,
      ai_reason: `Matches your preference for ${f.cuisine} cuisine and ${f.spice_level} spice level.`
    }));

    return res.json({ success: true, cards: formatted });
  } catch (err) {
    console.error('Error fetching swipe cards:', err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

// POST /api/swipes/action
exports.recordSwipeAction = (req, res) => {
  try {
    const userId = req.user ? req.user.id : 'demo_user_1';
    const { food_id, action } = req.body; // 'like', 'skip', 'save'

    if (!food_id || !action) {
      return res.status(400).json({ success: false, message: 'Food ID and action are required' });
    }

    const id = 'swipe_' + Date.now();
    db.run(
      `INSERT INTO food_swipes (id, user_id, food_id, action) VALUES (?, ?, ?, ?)`,
      [id, userId, food_id, action]
    );

    return res.json({
      success: true,
      message: `Recorded ${action} for food item`,
      action
    });
  } catch (err) {
    console.error('Error recording swipe:', err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};
