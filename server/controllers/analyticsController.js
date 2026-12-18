const db = require('../db/database');

async function getMoodJourneyAnalytics(req, res, next) {
  try {
    const userId = req.user.id;

    // Mood Frequency breakdown
    const moodFreqRows = db.all(
      `SELECT detected_mood, COUNT(*) as count 
       FROM mood_analyses 
       WHERE user_id = ? 
       GROUP BY detected_mood 
       ORDER BY count DESC`,
      [userId]
    );

    // Food Category breakdown from recommendations & saved foods
    const categoryRows = db.all(
      `SELECT f.category, COUNT(*) as count
       FROM recommendations r
       JOIN food_items f ON r.food_id = f.id
       WHERE r.user_id = ?
       GROUP BY f.category
       ORDER BY count DESC
       LIMIT 6`,
      [userId]
    );

    // Feedback rating distribution
    const ratingRows = db.all(
      `SELECT rating_score, COUNT(*) as count
       FROM feedback
       WHERE user_id = ?
       GROUP BY rating_score`,
      [userId]
    );

    // Recent Timeline Journey
    const timeline = db.all(
      `SELECT ma.id as mood_id, ma.raw_input, ma.detected_mood, ma.confidence_score, ma.created_at,
              (SELECT f.name FROM recommendations r JOIN food_items f ON r.food_id = f.id WHERE r.mood_analysis_id = ma.id ORDER BY r.match_score DESC LIMIT 1) as top_recommended_food
       FROM mood_analyses ma
       WHERE ma.user_id = ?
       ORDER BY ma.created_at DESC
       LIMIT 10`,
      [userId]
    );

    return res.json({
      success: true,
      data: {
        mood_frequency: moodFreqRows,
        category_breakdown: categoryRows,
        rating_distribution: ratingRows,
        timeline
      }
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getMoodJourneyAnalytics
};
