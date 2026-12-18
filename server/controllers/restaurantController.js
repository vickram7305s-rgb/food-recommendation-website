const db = require('../db/database');

const restaurantController = {
  // GET /api/restaurants
  getAllRestaurants: (req, res) => {
    try {
      const { cuisine, priceRange, search, maxDistance } = req.query;

      let query = `SELECT * FROM restaurants WHERE 1=1`;
      const params = [];

      if (cuisine && cuisine !== 'All' && cuisine !== 'Multi-Cuisine') {
        query += ` AND cuisine = ?`;
        params.push(cuisine);
      }

      if (priceRange && priceRange !== 'All') {
        query += ` AND price_range = ?`;
        params.push(priceRange);
      }

      if (search) {
        query += ` AND (name LIKE ? OR description LIKE ? OR cuisine LIKE ?)`;
        const term = `%${search}%`;
        params.push(term, term, term);
      }

      if (maxDistance) {
        query += ` AND distance_km <= ?`;
        params.push(parseFloat(maxDistance));
      }

      query += ` ORDER BY rating DESC`;

      const restaurants = db.all(query, params).map(r => ({
        ...r,
        images: JSON.parse(r.images || '[]')
      }));

      // Attach available table counts for each restaurant
      const restaurantsWithTables = restaurants.map(rest => {
        const availableTables = db.get(
          `SELECT COUNT(*) as count FROM restaurant_tables WHERE restaurant_id = ? AND status = 'Available'`,
          [rest.id]
        );
        return {
          ...rest,
          available_tables_count: availableTables ? availableTables.count : 0
        };
      });

      res.json({
        success: true,
        count: restaurantsWithTables.length,
        data: restaurantsWithTables
      });
    } catch (error) {
      console.error('Error fetching restaurants:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // GET /api/restaurants/:id
  getRestaurantById: (req, res) => {
    try {
      const { id } = req.params;
      const restaurant = db.get(`SELECT * FROM restaurants WHERE id = ?`, [id]);

      if (!restaurant) {
        return res.status(404).json({ success: false, message: 'Restaurant not found' });
      }

      restaurant.images = JSON.parse(restaurant.images || '[]');

      // Fetch menu foods
      const menuFoods = db.all(
        `SELECT * FROM food_items WHERE restaurant_id = ? OR cuisine = ? ORDER BY rating DESC`,
        [id, restaurant.cuisine]
      ).map(f => ({
        ...f,
        mood_tags: JSON.parse(f.mood_tags || '[]'),
        ingredients: JSON.parse(f.ingredients || '[]'),
        allergens: JSON.parse(f.allergens || '[]')
      }));

      // Fetch seating tables
      const tables = db.all(
        `SELECT * FROM restaurant_tables WHERE restaurant_id = ? ORDER BY table_number ASC`,
        [id]
      );

      // Fetch reviews
      const reviews = db.all(
        `SELECT * FROM restaurant_reviews WHERE restaurant_id = ? ORDER BY created_at DESC`,
        [id]
      );

      res.json({
        success: true,
        data: {
          ...restaurant,
          menu: menuFoods,
          tables,
          reviews
        }
      });
    } catch (error) {
      console.error('Error fetching restaurant detail:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // POST /api/restaurants/:id/reviews
  addReview: (req, res) => {
    try {
      const { id } = req.params;
      const { userName, rating, comment } = req.body;

      if (!userName || !rating || !comment) {
        return res.status(400).json({ success: false, message: 'User name, rating, and comment are required' });
      }

      const reviewId = require('crypto').randomUUID();
      db.run(
        `INSERT INTO restaurant_reviews (id, restaurant_id, user_name, rating, comment) VALUES (?, ?, ?, ?, ?)`,
        [reviewId, id, userName, parseFloat(rating), comment]
      );

      // Recalculate average rating
      const avgStat = db.get(
        `SELECT AVG(rating) as avg_rating, COUNT(*) as cnt FROM restaurant_reviews WHERE restaurant_id = ?`,
        [id]
      );

      if (avgStat && avgStat.avg_rating) {
        db.run(
          `UPDATE restaurants SET rating = ?, reviews_count = ? WHERE id = ?`,
          [+avgStat.avg_rating.toFixed(1), avgStat.cnt, id]
        );
      }

      res.status(201).json({ success: true, message: 'Review added successfully' });
    } catch (error) {
      console.error('Error adding review:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // GET /api/restaurants/:id/review-summary
  getReviewSummary: (req, res) => {
    try {
      const { id } = req.params;
      const reviews = db.all(`SELECT * FROM restaurant_reviews WHERE restaurant_id = ?`, [id]);
      const aiService = require('../services/aiService');
      const summary = aiService.summarizeReviews(reviews);

      res.json({
        success: true,
        restaurant_id: id,
        summary
      });
    } catch (error) {
      console.error('Error fetching review summary:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // GET /api/restaurants/:id/smart-menu
  getSmartMenu: (req, res) => {
    try {
      const { id } = req.params;
      const { mood = 'happy', occasion = 'casual' } = req.query;

      const restaurant = db.get(`SELECT * FROM restaurants WHERE id = ?`, [id]);
      if (!restaurant) {
        return res.status(404).json({ success: false, message: 'Restaurant not found' });
      }

      const menuFoods = db.all(
        `SELECT * FROM food_items WHERE restaurant_id = ? OR cuisine = ? ORDER BY rating DESC`,
        [id, restaurant.cuisine]
      ).map(f => ({
        ...f,
        mood_tags: JSON.parse(f.mood_tags || '[]'),
        ingredients: JSON.parse(f.ingredients || '[]'),
        allergens: JSON.parse(f.allergens || '[]')
      }));

      const aiService = require('../services/aiService');
      const categorizedMenu = aiService.analyzeRestaurantMenu(menuFoods, mood, occasion);

      res.json({
        success: true,
        restaurant_id: id,
        mood,
        occasion,
        smart_menu: categorizedMenu
      });
    } catch (error) {
      console.error('Error in smart menu analysis:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }
};

module.exports = restaurantController;
