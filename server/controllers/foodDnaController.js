const db = require('../db/database');

// GET /api/food-dna
exports.getFoodDNA = (req, res) => {
  try {
    const userId = req.user ? req.user.id : 'demo_user_1';

    let dna = db.get('SELECT * FROM food_dna WHERE user_id = ?', [userId]);

    if (!dna) {
      // Return realistic default Food DNA profile
      dna = {
        id: 'dna_' + Date.now(),
        user_id: userId,
        cuisines_breakdown: JSON.stringify({
          'South Indian': 32,
          'Chinese': 21,
          'Fast Food': 18,
          'Italian': 15,
          'Desserts': 14
        }),
        spice_tolerance: '🌶️🌶️🌶️ (High)',
        sweet_preference: 'High',
        savory_preference: 'High',
        avg_budget: 350,
        preferred_distance: 3.2,
        skipped_dishes: JSON.stringify(['Bitter Gourd Curry', 'Eggplant Soup']),
        updated_at: new Date().toISOString()
      };
    } else {
      dna.cuisines_breakdown = JSON.parse(dna.cuisines_breakdown || '{}');
      dna.skipped_dishes = JSON.parse(dna.skipped_dishes || '[]');
    }

    // AI Food Memory Insights
    const memoryInsights = [
      "You frequently order spicy South Indian dishes on weekends.",
      "You rate dessert lounges higher after 8:00 PM.",
      "Your average spend is ₹350 per meal.",
      "You haven't skipped any Chinese noodle dishes this month."
    ];

    return res.json({
      success: true,
      food_dna: dna,
      memory_insights: memoryInsights
    });
  } catch (err) {
    console.error('Error fetching Food DNA:', err);
    return res.status(500).json({ success: false, message: 'Server error loading Food DNA' });
  }
};

// PUT /api/food-dna
exports.updateFoodDNA = (req, res) => {
  try {
    const userId = req.user ? req.user.id : 'demo_user_1';
    const { spice_tolerance, sweet_preference, avg_budget, preferred_distance } = req.body;

    let existing = db.get('SELECT * FROM food_dna WHERE user_id = ?', [userId]);

    if (!existing) {
      db.run(
        `INSERT INTO food_dna (id, user_id, spice_tolerance, sweet_preference, avg_budget, preferred_distance)
         VALUES (?, ?, ?, ?, ?, ?)`,
        ['dna_' + Date.now(), userId, spice_tolerance || '🌶️🌶️ (Medium)', sweet_preference || 'Medium', avg_budget || 300, preferred_distance || 3.0]
      );
    } else {
      db.run(
        `UPDATE food_dna 
         SET spice_tolerance = ?, sweet_preference = ?, avg_budget = ?, preferred_distance = ?, updated_at = CURRENT_TIMESTAMP
         WHERE user_id = ?`,
        [spice_tolerance || existing.spice_tolerance, sweet_preference || existing.sweet_preference, avg_budget || existing.avg_budget, preferred_distance || existing.preferred_distance, userId]
      );
    }

    return res.json({ success: true, message: 'Food DNA updated successfully' });
  } catch (err) {
    console.error('Error updating Food DNA:', err);
    return res.status(500).json({ success: false, message: 'Failed to update Food DNA' });
  }
};
