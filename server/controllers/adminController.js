const db = require('../db/database');
const crypto = require('crypto');

async function getAdminStats(req, res, next) {
  try {
    const totalUsers = db.get('SELECT COUNT(*) as c FROM users').c;
    const totalFoods = db.get('SELECT COUNT(*) as c FROM food_items').c;
    const totalAnalyses = db.get('SELECT COUNT(*) as c FROM mood_analyses').c;
    const totalRecommendations = db.get('SELECT COUNT(*) as c FROM recommendations').c;

    const totalRestaurants = db.get('SELECT COUNT(*) as c FROM restaurants').c || 0;
    const totalBookings = db.get('SELECT COUNT(*) as c FROM bookings').c || 0;
    const todaysBookings = db.get("SELECT COUNT(*) as c FROM bookings WHERE booking_date = DATE('now')").c || 0;
    const availableTables = db.get("SELECT COUNT(*) as c FROM restaurant_tables WHERE status = 'Available'").c || 0;

    const topMoods = db.all(
      `SELECT detected_mood, COUNT(*) as count 
       FROM mood_analyses 
       GROUP BY detected_mood 
       ORDER BY count DESC 
       LIMIT 5`
    );

    const topFoods = db.all(
      `SELECT f.name, f.cuisine, f.category, COUNT(sf.id) as saves_count
       FROM food_items f
       LEFT JOIN saved_foods sf ON f.id = sf.food_id
       GROUP BY f.id
       ORDER BY saves_count DESC
       LIMIT 5`
    );

    const recentBookings = db.all(
      `SELECT b.*, r.name as restaurant_name, t.table_number
       FROM bookings b
       JOIN restaurants r ON b.restaurant_id = r.id
       JOIN restaurant_tables t ON b.table_id = t.id
       ORDER BY b.created_at DESC
       LIMIT 5`
    );

    return res.json({
      success: true,
      data: {
        totals: {
          users: totalUsers,
          food_items: totalFoods,
          mood_analyses: totalAnalyses,
          recommendations: totalRecommendations,
          restaurants: totalRestaurants,
          bookings: totalBookings,
          todays_bookings: todaysBookings,
          available_tables: availableTables
        },
        top_moods: topMoods,
        top_saved_foods: topFoods,
        recent_bookings: recentBookings
      }
    });
  } catch (err) {
    next(err);
  }
}

async function addFood(req, res, next) {
  try {
    const {
      name, description, image_url, category, cuisine, meal_type,
      mood_tags, ingredients, preparation_time, calories, protein,
      carbohydrates, fats, vegetarian, vegan, spice_level, allergens,
      price_range, recipe_steps, nutritional_notes
    } = req.body;

    if (!name || !description || !category || !cuisine || !meal_type) {
      return res.status(400).json({
        success: false,
        message: 'Name, description, category, cuisine, and meal_type are required',
        error_code: 'VALIDATION_ERROR'
      });
    }

    const id = crypto.randomUUID();
    db.run(
      `INSERT INTO food_items (
        id, name, description, image_url, category, cuisine, meal_type,
        mood_tags, ingredients, preparation_time, calories, protein,
        carbohydrates, fats, vegetarian, vegan, spice_level, allergens,
        price_range, recipe_steps, nutritional_notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        name,
        description,
        image_url || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
        category,
        cuisine,
        meal_type,
        JSON.stringify(Array.isArray(mood_tags) ? mood_tags : ['neutral']),
        JSON.stringify(Array.isArray(ingredients) ? ingredients : []),
        Number(preparation_time || 20),
        Number(calories || 400),
        Number(protein || 15),
        Number(carbohydrates || 50),
        Number(fats || 12),
        vegetarian ? 1 : 0,
        vegan ? 1 : 0,
        spice_level || 'medium',
        JSON.stringify(Array.isArray(allergens) ? allergens : []),
        price_range || '$$',
        JSON.stringify(Array.isArray(recipe_steps) ? recipe_steps : []),
        nutritional_notes || ''
      ]
    );

    return res.status(201).json({
      success: true,
      message: 'Food item created successfully',
      data: { id }
    });
  } catch (err) {
    next(err);
  }
}

async function updateFood(req, res, next) {
  try {
    const { id } = req.params;
    const food = db.get('SELECT id FROM food_items WHERE id = ?', [id]);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found',
        error_code: 'FOOD_NOT_FOUND'
      });
    }

    const {
      name, description, image_url, category, cuisine, meal_type,
      mood_tags, ingredients, preparation_time, calories, protein,
      carbohydrates, fats, vegetarian, vegan, spice_level, allergens,
      price_range, recipe_steps, nutritional_notes
    } = req.body;

    db.run(
      `UPDATE food_items SET
        name = COALESCE(?, name),
        description = COALESCE(?, description),
        image_url = COALESCE(?, image_url),
        category = COALESCE(?, category),
        cuisine = COALESCE(?, cuisine),
        meal_type = COALESCE(?, meal_type),
        mood_tags = COALESCE(?, mood_tags),
        ingredients = COALESCE(?, ingredients),
        preparation_time = COALESCE(?, preparation_time),
        calories = COALESCE(?, calories),
        protein = COALESCE(?, protein),
        carbohydrates = COALESCE(?, carbohydrates),
        fats = COALESCE(?, fats),
        vegetarian = COALESCE(?, vegetarian),
        vegan = COALESCE(?, vegan),
        spice_level = COALESCE(?, spice_level),
        allergens = COALESCE(?, allergens),
        price_range = COALESCE(?, price_range),
        recipe_steps = COALESCE(?, recipe_steps),
        nutritional_notes = COALESCE(?, nutritional_notes)
       WHERE id = ?`,
      [
        name, description, image_url, category, cuisine, meal_type,
        mood_tags ? JSON.stringify(mood_tags) : null,
        ingredients ? JSON.stringify(ingredients) : null,
        preparation_time, calories, protein, carbohydrates, fats,
        vegetarian !== undefined ? (vegetarian ? 1 : 0) : null,
        vegan !== undefined ? (vegan ? 1 : 0) : null,
        spice_level,
        allergens ? JSON.stringify(allergens) : null,
        price_range,
        recipe_steps ? JSON.stringify(recipe_steps) : null,
        nutritional_notes,
        id
      ]
    );

    return res.json({
      success: true,
      message: 'Food item updated successfully'
    });
  } catch (err) {
    next(err);
  }
}

async function deleteFood(req, res, next) {
  try {
    const { id } = req.params;
    db.run('DELETE FROM food_items WHERE id = ?', [id]);
    return res.json({
      success: true,
      message: 'Food item deleted successfully'
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAdminStats,
  addFood,
  updateFood,
  deleteFood
};
