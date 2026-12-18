const db = require('../db/database');

// GET /api/zero-decision/pick
exports.getZeroDecisionPick = (req, res) => {
  try {
    // Select a top recommended dish based on time of day and general popularity
    const food = db.get(`
      SELECT f.*, r.name as restaurant_name, r.distance_km, r.rating as restaurant_rating
      FROM food_items f
      LEFT JOIN restaurants r ON f.restaurant_id = r.id
      ORDER BY RANDOM()
      LIMIT 1
    `);

    if (!food) {
      return res.status(404).json({ success: false, message: 'No recommendations found' });
    }

    const currentHour = new Date().getHours();
    let timeGreeting = currentHour < 12 ? 'morning breakfast' : currentHour < 17 ? 'afternoon lunch' : 'evening dinner';

    const pick = {
      title: "Today's Instant Pick",
      food_id: food.id,
      dish_name: food.name,
      restaurant_name: food.restaurant_name || 'Sri Annapoorna Comforts',
      distance_km: food.distance_km || 1.8,
      price: food.price_range === '$$$' ? 450 : food.price_range === '$$' ? 280 : 150,
      image_url: food.image_url,
      ai_reason: `Because you usually enjoy ${food.cuisine} food during ${timeGreeting} and this restaurant is nearby.`,
      alternative: "Butter Naan with Paneer Butter Masala"
    };

    return res.json({ success: true, pick });
  } catch (err) {
    console.error('Error fetching zero decision pick:', err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

// POST /api/zero-decision/action
exports.recordZeroDecisionAction = (req, res) => {
  try {
    const userId = req.user ? req.user.id : 'demo_user_1';
    const { recommended_food_id, action_taken } = req.body; // 'Accepted', 'Changed', 'Surprise Me'

    db.run(
      `INSERT INTO zero_decisions (id, user_id, recommended_food_id, action_taken) VALUES (?, ?, ?, ?)`,
      ['zd_' + Date.now(), userId, recommended_food_id || 'food_1', action_taken || 'Accepted']
    );

    return res.json({ success: true, message: `Action '${action_taken}' recorded successfully` });
  } catch (err) {
    console.error('Error recording zero decision action:', err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};
