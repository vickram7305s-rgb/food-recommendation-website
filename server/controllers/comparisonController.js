const db = require('../db/database');

async function compareRestaurants(req, res) {
  try {
    const { restaurant1Id, restaurant2Id } = req.body;

    const r1 = db.get('SELECT * FROM restaurants WHERE id = ?', [restaurant1Id || 'rest-1']);
    const r2 = db.get('SELECT * FROM restaurants WHERE id = ?', [restaurant2Id || 'rest-2']);

    if (!r1 || !r2) {
      return res.status(404).json({ success: false, message: 'One or both restaurants not found' });
    }

    const m1 = db.all('SELECT * FROM food_items WHERE restaurant_id = ? LIMIT 5', [r1.id]);
    const m2 = db.all('SELECT * FROM food_items WHERE restaurant_id = ? LIMIT 5', [r2.id]);

    const evaluation = {
      closer_option: r1.distance_km < r2.distance_km ? r1.name : r2.name,
      higher_rating: r1.rating >= r2.rating ? r1.name : r2.name,
      more_budget_friendly: r1.avg_price_num <= r2.avg_price_num ? r1.name : r2.name,
      neutral_summary: `${r1.name} offers closer proximity (${r1.distance_km} km) with a ${r1.rating}★ rating, while ${r2.name} features ${r2.cuisine} specialties priced around ${r2.price_range}.`
    };

    return res.json({
      success: true,
      restaurant_1: { ...r1, sample_menu: m1 },
      restaurant_2: { ...r2, sample_menu: m2 },
      comparison_evaluation: evaluation
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
}

module.exports = {
  compareRestaurants
};
