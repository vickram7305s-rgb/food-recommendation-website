const db = require('../db/database');
const crypto = require('crypto');

async function getFoods(req, res, next) {
  try {
    const {
      cuisine,
      meal_type,
      category,
      vegetarian,
      vegan,
      spice_level,
      max_prep_time,
      max_calories,
      search,
      page = 1,
      limit = 20
    } = req.query;

    let sql = 'SELECT * FROM food_items WHERE 1=1';
    const params = [];

    if (cuisine) {
      sql += ' AND LOWER(cuisine) = LOWER(?)';
      params.push(cuisine);
    }

    if (meal_type) {
      sql += ' AND LOWER(meal_type) = LOWER(?)';
      params.push(meal_type);
    }

    if (category) {
      sql += ' AND LOWER(category) = LOWER(?)';
      params.push(category);
    }

    if (vegetarian === 'true') {
      sql += ' AND vegetarian = 1';
    }

    if (vegan === 'true') {
      sql += ' AND vegan = 1';
    }

    if (spice_level) {
      sql += ' AND LOWER(spice_level) = LOWER(?)';
      params.push(spice_level);
    }

    if (max_prep_time) {
      sql += ' AND preparation_time <= ?';
      params.push(Number(max_prep_time));
    }

    if (max_calories) {
      sql += ' AND calories <= ?';
      params.push(Number(max_calories));
    }

    if (search) {
      sql += ' AND (LOWER(name) LIKE ? OR LOWER(description) LIKE ? OR LOWER(ingredients) LIKE ?)';
      const term = `%${search.toLowerCase().trim()}%`;
      params.push(term, term, term);
    }

    // Pagination
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(100, Math.max(1, parseInt(limit)));
    const offset = (pageNum - 1) * limitNum;

    // Total Count
    const countSql = sql.replace('SELECT *', 'SELECT COUNT(*) as total');
    const totalRow = db.get(countSql, params);
    const totalItems = totalRow ? totalRow.total : 0;

    sql += ' ORDER BY popularity_score DESC, rating DESC LIMIT ? OFFSET ?';
    params.push(limitNum, offset);

    const rows = db.all(sql, params);

    const formattedFoods = rows.map(food => ({
      ...food,
      vegetarian: Boolean(food.vegetarian),
      vegan: Boolean(food.vegan),
      mood_tags: JSON.parse(food.mood_tags || '[]'),
      ingredients: JSON.parse(food.ingredients || '[]'),
      allergens: JSON.parse(food.allergens || '[]'),
      recipe_steps: JSON.parse(food.recipe_steps || '[]')
    }));

    return res.json({
      success: true,
      data: {
        foods: formattedFoods,
        pagination: {
          total_items: totalItems,
          total_pages: Math.ceil(totalItems / limitNum),
          current_page: pageNum,
          limit: limitNum
        }
      }
    });
  } catch (err) {
    next(err);
  }
}

async function getFoodById(req, res, next) {
  try {
    const { id } = req.params;
    const food = db.get('SELECT * FROM food_items WHERE id = ?', [id]);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found',
        error_code: 'FOOD_NOT_FOUND'
      });
    }

    // Parse JSON arrays
    const parsedFood = {
      ...food,
      vegetarian: Boolean(food.vegetarian),
      vegan: Boolean(food.vegan),
      mood_tags: JSON.parse(food.mood_tags || '[]'),
      ingredients: JSON.parse(food.ingredients || '[]'),
      allergens: JSON.parse(food.allergens || '[]'),
      recipe_steps: JSON.parse(food.recipe_steps || '[]')
    };

    // Find similar foods (same cuisine or category)
    const similarRows = db.all(
      `SELECT id, name, image_url, cuisine, category, rating, preparation_time, calories, spice_level, vegetarian, vegan 
       FROM food_items 
       WHERE id != ? AND (cuisine = ? OR category = ?)
       LIMIT 4`,
      [food.id, food.cuisine, food.category]
    );

    const isSaved = req.user
      ? Boolean(db.get('SELECT id FROM saved_foods WHERE user_id = ? AND food_id = ?', [req.user.id, food.id]))
      : false;

    return res.json({
      success: true,
      data: {
        food: parsedFood,
        is_saved: isSaved,
        similar_foods: similarRows.map(s => ({
          ...s,
          vegetarian: Boolean(s.vegetarian),
          vegan: Boolean(s.vegan)
        }))
      }
    });
  } catch (err) {
    next(err);
  }
}

async function toggleSaveFood(req, res, next) {
  try {
    const { id: foodId } = req.params;
    const userId = req.user.id;

    const existing = db.get('SELECT id FROM saved_foods WHERE user_id = ? AND food_id = ?', [userId, foodId]);

    if (existing) {
      db.run('DELETE FROM saved_foods WHERE id = ?', [existing.id]);
      return res.json({
        success: true,
        message: 'Food item removed from saved favorites',
        saved: false
      });
    } else {
      const savedId = crypto.randomUUID();
      db.run('INSERT INTO saved_foods (id, user_id, food_id) VALUES (?, ?, ?)', [savedId, userId, foodId]);
      return res.json({
        success: true,
        message: 'Food item saved to your favorites',
        saved: true
      });
    }
  } catch (err) {
    next(err);
  }
}

async function getSavedFoods(req, res, next) {
  try {
    const userId = req.user.id;
    const rows = db.all(
      `SELECT f.*, sf.created_at as saved_at 
       FROM food_items f
       JOIN saved_foods sf ON f.id = sf.food_id
       WHERE sf.user_id = ?
       ORDER BY sf.created_at DESC`,
      [userId]
    );

    const formatted = rows.map(food => ({
      ...food,
      vegetarian: Boolean(food.vegetarian),
      vegan: Boolean(food.vegan),
      mood_tags: JSON.parse(food.mood_tags || '[]'),
      ingredients: JSON.parse(food.ingredients || '[]'),
      allergens: JSON.parse(food.allergens || '[]'),
      recipe_steps: JSON.parse(food.recipe_steps || '[]')
    }));

    return res.json({
      success: true,
      data: formatted
    });
  } catch (err) {
    next(err);
  }
}

async function buildComboMeal(req, res, next) {
  try {
    const { budget, cuisine, spice, guests } = req.body;
    const aiService = require('../services/aiService');
    const combo = aiService.generateComboMeal({ budget, cuisine, spice, guests });
    return res.json(combo);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getFoods,
  getFoodById,
  toggleSaveFood,
  getSavedFoods,
  buildComboMeal
};
