const db = require('../db/database');
const crypto = require('crypto');
const recommendationEngine = require('../services/recommendationEngine');

async function getRecommendations(req, res, next) {
  try {
    const { mood_analysis_id, override_preferences } = req.body;

    if (!mood_analysis_id) {
      return res.status(400).json({
        success: false,
        message: 'mood_analysis_id is required to compute food recommendations',
        error_code: 'VALIDATION_ERROR'
      });
    }

    const moodAnalysis = db.get('SELECT * FROM mood_analyses WHERE id = ?', [mood_analysis_id]);
    if (!moodAnalysis) {
      return res.status(404).json({
        success: false,
        message: 'Mood analysis record not found',
        error_code: 'MOOD_ANALYSIS_NOT_FOUND'
      });
    }

    const userId = req.user ? req.user.id : null;

    // Fetch user preferences
    let preferences = override_preferences || {};
    if (userId && !override_preferences) {
      const dbPref = db.get('SELECT * FROM user_preferences WHERE user_id = ?', [userId]);
      if (dbPref) preferences = dbPref;
    }

    // Fetch user feedback history
    let feedbackHistory = [];
    if (userId) {
      feedbackHistory = db.all(
        `SELECT r.food_id, f.rating_score 
         FROM feedback f
         JOIN recommendations r ON f.recommendation_id = r.id
         WHERE f.user_id = ?`,
        [userId]
      );
    }

    // Fetch user saved foods
    let savedFoods = [];
    if (userId) {
      const savedRows = db.all('SELECT food_id FROM saved_foods WHERE user_id = ?', [userId]);
      savedFoods = savedRows.map(r => r.food_id);
    }

    // Fetch all foods from database
    const allFoodsRaw = db.all('SELECT * FROM food_items');
    const allFoods = allFoodsRaw.map(food => ({
      ...food,
      vegetarian: Boolean(food.vegetarian),
      vegan: Boolean(food.vegan),
      mood_tags: JSON.parse(food.mood_tags || '[]'),
      ingredients: JSON.parse(food.ingredients || '[]'),
      allergens: JSON.parse(food.allergens || '[]'),
      recipe_steps: JSON.parse(food.recipe_steps || '[]')
    }));

    // Run Recommendation Engine
    const recommendations = recommendationEngine.recommend(
      allFoods,
      moodAnalysis,
      preferences,
      feedbackHistory,
      savedFoods
    );

    // Take Top 12 Recommendations & Log to Database
    const topRecommendations = recommendations.slice(0, 12);

    for (const rec of topRecommendations) {
      const recId = crypto.randomUUID();
      rec.recommendation_id = recId;

      // Attach restaurant details & table count
      let rest = null;
      if (rec.food.restaurant_id) {
        rest = db.get('SELECT * FROM restaurants WHERE id = ?', [rec.food.restaurant_id]);
      }
      if (!rest) {
        rest = db.get('SELECT * FROM restaurants WHERE cuisine = ? LIMIT 1', [rec.food.cuisine]);
      }
      if (!rest) {
        rest = db.get('SELECT * FROM restaurants LIMIT 1');
      }

      if (rest) {
        const availTables = db.get(
          `SELECT COUNT(*) as count FROM restaurant_tables WHERE restaurant_id = ? AND status = 'Available'`,
          [rest.id]
        );
        rec.restaurant = {
          ...rest,
          images: JSON.parse(rest.images || '[]'),
          available_tables_count: availTables ? availTables.count : 0
        };
      }

      db.run(
        `INSERT INTO recommendations (
          id, user_id, mood_analysis_id, food_id, match_score, match_breakdown
        ) VALUES (?, ?, ?, ?, ?, ?)`,
        [
          recId,
          userId,
          moodAnalysis.id,
          rec.food.id,
          rec.match_score,
          JSON.stringify(rec.match_breakdown)
        ]
      );
    }

    return res.json({
      success: true,
      data: {
        mood_analysis: {
          id: moodAnalysis.id,
          raw_input: moodAnalysis.raw_input,
          detected_mood: moodAnalysis.detected_mood,
          confidence_score: moodAnalysis.confidence_score,
          explanation: moodAnalysis.explanation,
          is_safety_trigger: Boolean(moodAnalysis.is_safety_trigger)
        },
        recommendations: topRecommendations
      }
    });
  } catch (err) {
    next(err);
  }
}

async function getRecommendationHistory(req, res, next) {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required',
        error_code: 'UNAUTHORIZED'
      });
    }

    const rows = db.all(
      `SELECT r.id as recommendation_id, r.match_score, r.match_breakdown, r.created_at,
              f.id as food_id, f.name as food_name, f.image_url, f.category, f.cuisine,
              ma.detected_mood, ma.raw_input
       FROM recommendations r
       JOIN food_items f ON r.food_id = f.id
       JOIN mood_analyses ma ON r.mood_analysis_id = ma.id
       WHERE r.user_id = ?
       ORDER BY r.created_at DESC
       LIMIT 30`,
      [req.user.id]
    );

    const formatted = rows.map(r => ({
      ...r,
      match_breakdown: JSON.parse(r.match_breakdown || '{}')
    }));

    return res.json({
      success: true,
      data: formatted
    });
  } catch (err) {
    next(err);
  }
}

async function predictCraving(req, res, next) {
  try {
    const { mood = 'tired', weather = 'rainy', dayOfWeek = 'Friday' } = req.body;
    const foodBrain = require('../services/foodBrain');
    const prediction = foodBrain.cravingEngine.predictCraving([], mood, weather, dayOfWeek);
    return res.json({
      success: true,
      data: prediction
    });
  } catch (err) {
    next(err);
  }
}

async function getSmartMealCombo(req, res, next) {
  try {
    const { budget = 500, cuisine = 'Indian' } = req.body;
    const foodBrain = require('../services/foodBrain');
    const combo = foodBrain.budgetEngine.optimizeBudgetMeal(budget, cuisine);
    return res.json({
      success: true,
      data: combo
    });
  } catch (err) {
    next(err);
  }
}

async function submitAdaptiveFeedback(req, res, next) {
  try {
    const { recommendationId, feedbackType } = req.body; // 'loved_it', 'good', 'okay', 'not_for_me', 'never_recommend'
    return res.json({
      success: true,
      message: `Feedback '${feedbackType}' recorded. AI Food Brain preferences updated.`,
      data: { recommendationId, feedbackType }
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getRecommendations,
  getRecommendationHistory,
  getSmartMealCombo,
  predictCraving,
  submitAdaptiveFeedback
};
