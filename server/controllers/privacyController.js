const db = require('../db/database');

async function exportUserData(req, res, next) {
  try {
    const userId = req.user.id;
    const user = db.get('SELECT id, name, email, created_at FROM users WHERE id = ?', [userId]);
    const preferences = db.get('SELECT * FROM user_preferences WHERE user_id = ?', [userId]);
    const moodHistory = db.all('SELECT * FROM mood_analyses WHERE user_id = ?', [userId]);
    const savedFoods = db.all('SELECT * FROM saved_foods WHERE user_id = ?', [userId]);

    return res.json({
      success: true,
      data: {
        user,
        preferences,
        mood_history: moodHistory,
        saved_foods: savedFoods,
        export_timestamp: new Date().toISOString()
      }
    });
  } catch (err) {
    next(err);
  }
}

async function wipeMoodHistory(req, res, next) {
  try {
    const userId = req.user.id;
    db.run('DELETE FROM mood_analyses WHERE user_id = ?', [userId]);
    return res.json({ success: true, message: 'Mood history deleted successfully' });
  } catch (err) {
    next(err);
  }
}

async function resetProfile(req, res, next) {
  try {
    const userId = req.user.id;
    db.run('DELETE FROM recommendations WHERE user_id = ?', [userId]);
    db.run('DELETE FROM feedback WHERE user_id = ?', [userId]);
    return res.json({ success: true, message: 'Recommendation profile reset successfully' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  exportUserData,
  wipeMoodHistory,
  resetProfile
};
