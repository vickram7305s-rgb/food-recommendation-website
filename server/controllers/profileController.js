const db = require('../db/database');

async function getProfile(req, res, next) {
  try {
    const userId = req.user.id;
    const user = db.get('SELECT id, name, email, role, created_at FROM users WHERE id = ?', [userId]);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
        error_code: 'USER_NOT_FOUND'
      });
    }

    let preferences = db.get('SELECT * FROM user_preferences WHERE user_id = ?', [userId]);

    if (preferences) {
      preferences = {
        ...preferences,
        cuisines: JSON.parse(preferences.cuisines || '[]'),
        avoid_ingredients: JSON.parse(preferences.avoid_ingredients || '[]')
      };
    }

    // Saved count & feedback count stats
    const savedCount = db.get('SELECT COUNT(*) as count FROM saved_foods WHERE user_id = ?', [userId]).count;
    const moodCount = db.get('SELECT COUNT(*) as count FROM mood_analyses WHERE user_id = ?', [userId]).count;
    const recCount = db.get('SELECT COUNT(*) as count FROM recommendations WHERE user_id = ?', [userId]).count;

    return res.json({
      success: true,
      data: {
        user,
        preferences,
        stats: {
          saved_foods_count: savedCount,
          mood_logs_count: moodCount,
          total_recommendations_received: recCount
        }
      }
    });
  } catch (err) {
    next(err);
  }
}

async function updatePreferences(req, res, next) {
  try {
    const userId = req.user.id;
    const {
      dietary_type,
      cuisines,
      avoid_ingredients,
      spice_preference,
      max_prep_time,
      max_calories
    } = req.body;

    const existing = db.get('SELECT id FROM user_preferences WHERE user_id = ?', [userId]);

    const cuisinesJson = JSON.stringify(Array.isArray(cuisines) ? cuisines : []);
    const avoidJson = JSON.stringify(Array.isArray(avoid_ingredients) ? avoid_ingredients : []);

    if (existing) {
      db.run(
        `UPDATE user_preferences SET
          dietary_type = ?,
          cuisines = ?,
          avoid_ingredients = ?,
          spice_preference = ?,
          max_prep_time = ?,
          max_calories = ?,
          updated_at = CURRENT_TIMESTAMP
         WHERE user_id = ?`,
        [
          dietary_type || 'no_preference',
          cuisinesJson,
          avoidJson,
          spice_preference || 'medium',
          max_prep_time || 60,
          max_calories || 1200,
          userId
        ]
      );
    } else {
      const crypto = require('crypto');
      const prefId = crypto.randomUUID();
      db.run(
        `INSERT INTO user_preferences (
          id, user_id, dietary_type, cuisines, avoid_ingredients, spice_preference, max_prep_time, max_calories
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          prefId,
          userId,
          dietary_type || 'no_preference',
          cuisinesJson,
          avoidJson,
          spice_preference || 'medium',
          max_prep_time || 60,
          max_calories || 1200
        ]
      );
    }

    const updated = db.get('SELECT * FROM user_preferences WHERE user_id = ?', [userId]);

    return res.json({
      success: true,
      message: 'Preferences updated successfully',
      data: {
        ...updated,
        cuisines: JSON.parse(updated.cuisines || '[]'),
        avoid_ingredients: JSON.parse(updated.avoid_ingredients || '[]')
      }
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getProfile,
  updatePreferences
};
