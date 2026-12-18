const { DatabaseSync } = require('node:sqlite');
const path = require('path');
const fs = require('fs');

const dbPath = process.env.DB_PATH || path.join(__dirname, 'mood_to_food.db');
const db = new DatabaseSync(dbPath);

// Enable foreign keys, WAL mode & busy timeout
db.exec('PRAGMA foreign_keys = ON;');
try {
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA busy_timeout = 5000;');
} catch (e) {
  // Ignore
}

function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT DEFAULT 'user',
      avatar_url TEXT,
      streak_days INTEGER DEFAULT 1,
      last_login_date TEXT,
      language_preference TEXT DEFAULT 'en',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS user_preferences (
      id TEXT PRIMARY KEY,
      user_id TEXT UNIQUE NOT NULL,
      dietary_type TEXT DEFAULT 'no_preference',
      cuisines TEXT DEFAULT '[]',
      avoid_ingredients TEXT DEFAULT '[]',
      allergies TEXT DEFAULT '[]',
      spice_preference TEXT DEFAULT 'medium',
      max_prep_time INTEGER DEFAULT 60,
      max_calories INTEGER DEFAULT 1200,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS food_items (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      image_url TEXT NOT NULL,
      category TEXT NOT NULL,
      cuisine TEXT NOT NULL,
      meal_type TEXT NOT NULL,
      mood_tags TEXT NOT NULL,
      ingredients TEXT NOT NULL,
      preparation_time INTEGER NOT NULL,
      calories INTEGER NOT NULL,
      protein INTEGER NOT NULL,
      carbohydrates INTEGER NOT NULL,
      fats INTEGER NOT NULL,
      vegetarian BOOLEAN NOT NULL DEFAULT 0,
      vegan BOOLEAN NOT NULL DEFAULT 0,
      spice_level TEXT DEFAULT 'medium',
      allergens TEXT DEFAULT '[]',
      price_range TEXT DEFAULT '$$',
      rating REAL DEFAULT 4.5,
      popularity_score INTEGER DEFAULT 50,
      recipe_steps TEXT DEFAULT '[]',
      nutritional_notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS mood_analyses (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      raw_input TEXT NOT NULL,
      detected_mood TEXT NOT NULL,
      secondary_mood TEXT,
      mood_intensity INTEGER DEFAULT 75,
      confidence_score REAL NOT NULL,
      context_keywords TEXT DEFAULT '[]',
      explanation TEXT NOT NULL,
      is_safety_trigger BOOLEAN DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS recommendations (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      mood_analysis_id TEXT NOT NULL,
      food_id TEXT NOT NULL,
      mode TEXT DEFAULT 'mood_match',
      match_score REAL NOT NULL,
      match_breakdown TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
      FOREIGN KEY (mood_analysis_id) REFERENCES mood_analyses(id) ON DELETE CASCADE,
      FOREIGN KEY (food_id) REFERENCES food_items(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS feedback (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      recommendation_id TEXT NOT NULL,
      rating_score INTEGER NOT NULL,
      comments TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (recommendation_id) REFERENCES recommendations(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS saved_foods (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      food_id TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(user_id, food_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (food_id) REFERENCES food_items(id) ON DELETE CASCADE
    );

    -- NEW UPGRADED MODULE TABLES
    CREATE TABLE IF NOT EXISTS pantry_items (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      ingredient_name TEXT NOT NULL,
      quantity INTEGER DEFAULT 1,
      unit TEXT DEFAULT 'pcs',
      expiry_date TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS meal_plans (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      title TEXT NOT NULL,
      plan_data TEXT NOT NULL, -- JSON 7 days x 4 meals
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS grocery_lists (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      meal_plan_id TEXT,
      items TEXT NOT NULL, -- JSON array of items with checked state
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS food_collections (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT,
      is_private BOOLEAN DEFAULT 1,
      food_ids TEXT DEFAULT '[]',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS achievements (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      badge_code TEXT NOT NULL,
      badge_name TEXT NOT NULL,
      description TEXT,
      unlocked_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(user_id, badge_code),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS daily_quests (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      quest_title TEXT NOT NULL,
      quest_desc TEXT NOT NULL,
      reward_points INTEGER DEFAULT 50,
      is_completed BOOLEAN DEFAULT 0,
      quest_date TEXT DEFAULT CURRENT_DATE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS chat_messages (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      role TEXT NOT NULL,
      content TEXT NOT NULL,
      intent TEXT,
      suggested_foods TEXT DEFAULT '[]',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- MOOD2FOOD RESTAURANT & TABLE BOOKING MODULES
    CREATE TABLE IF NOT EXISTS restaurants (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      tagline TEXT,
      description TEXT NOT NULL,
      image_url TEXT NOT NULL,
      images TEXT DEFAULT '[]',
      cuisine TEXT NOT NULL,
      dietary_type TEXT DEFAULT 'Both',
      address TEXT NOT NULL,
      distance_km REAL DEFAULT 2.5,
      rating REAL DEFAULT 4.5,
      reviews_count INTEGER DEFAULT 128,
      price_range TEXT DEFAULT '₹200–₹400',
      avg_price_num INTEGER DEFAULT 300,
      opening_hours TEXT DEFAULT '10:00 AM - 11:00 PM',
      contact_phone TEXT,
      contact_email TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS restaurant_tables (
      id TEXT PRIMARY KEY,
      restaurant_id TEXT NOT NULL,
      table_number TEXT NOT NULL,
      capacity INTEGER NOT NULL DEFAULT 4,
      location_zone TEXT DEFAULT 'Main Floor', -- 'Window', 'Main Floor', 'Corner', 'Outdoor', 'Private Booth', 'Bar'
      status TEXT DEFAULT 'Available', -- 'Available', 'Booked', 'Selected', 'Unavailable'
      table_charge REAL DEFAULT 100,
      position_x INTEGER DEFAULT 0,
      position_y INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id TEXT PRIMARY KEY,
      booking_code TEXT UNIQUE NOT NULL,
      user_id TEXT,
      user_name TEXT NOT NULL,
      user_email TEXT NOT NULL,
      user_phone TEXT NOT NULL,
      restaurant_id TEXT NOT NULL,
      table_id TEXT NOT NULL,
      booking_date TEXT NOT NULL,
      booking_time TEXT NOT NULL,
      end_time TEXT,
      table_charge REAL DEFAULT 100,
      guests INTEGER NOT NULL DEFAULT 2,
      special_requests TEXT,
      deposit_percentage INTEGER DEFAULT 20,
      deposit_amount REAL DEFAULT 0,
      estimated_bill_amount REAL DEFAULT 0,
      payment_status TEXT DEFAULT 'Paid',
      payment_transaction_id TEXT,
      payment_method TEXT DEFAULT 'UPI',
      pre_ordered_dishes TEXT DEFAULT '[]',
      status TEXT DEFAULT 'Confirmed', -- 'Confirmed', 'Completed', 'Cancelled'
      qr_code_data TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
      FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE,
      FOREIGN KEY (table_id) REFERENCES restaurant_tables(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS restaurant_reviews (
      id TEXT PRIMARY KEY,
      restaurant_id TEXT NOT NULL,
      user_id TEXT,
      user_name TEXT NOT NULL,
      rating REAL NOT NULL,
      comment TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE
    );

    -- FOOD ORDERING & PAYMENT MODULES
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      order_code TEXT UNIQUE NOT NULL,
      user_id TEXT,
      user_name TEXT NOT NULL,
      user_phone TEXT NOT NULL,
      restaurant_id TEXT NOT NULL,
      order_type TEXT DEFAULT 'Delivery', -- 'Dine-in', 'Takeaway', 'Delivery'
      items TEXT NOT NULL, -- JSON array of items { food_id, name, price, quantity, special_instructions }
      total_amount REAL NOT NULL,
      discount_amount REAL DEFAULT 0,
      tax_amount REAL DEFAULT 0,
      delivery_fee REAL DEFAULT 0,
      status TEXT DEFAULT 'Placed', -- 'Placed', 'Accepted', 'Preparing', 'Ready', 'Out for Delivery', 'Delivered', 'Cancelled'
      payment_status TEXT DEFAULT 'Paid', -- 'Pending', 'Paid', 'Failed'
      delivery_address TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
      FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS payments (
      id TEXT PRIMARY KEY,
      order_id TEXT,
      booking_id TEXT,
      user_id TEXT,
      amount REAL NOT NULL,
      payment_method TEXT DEFAULT 'UPI', -- 'UPI', 'Card', 'NetBanking', 'Wallet'
      transaction_ref TEXT UNIQUE NOT NULL,
      verification_status TEXT DEFAULT 'Verified', -- 'Verified', 'Pending', 'Failed'
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS coupons (
      id TEXT PRIMARY KEY,
      code TEXT UNIQUE NOT NULL,
      discount_percent INTEGER NOT NULL,
      max_discount REAL DEFAULT 100,
      min_spend REAL DEFAULT 200,
      active_until TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS dining_groups (
      id TEXT PRIMARY KEY,
      group_code TEXT UNIQUE NOT NULL,
      creator_id TEXT NOT NULL,
      title TEXT NOT NULL,
      restaurant_id TEXT,
      table_id TEXT,
      booking_id TEXT,
      total_amount REAL DEFAULT 0,
      split_mode TEXT DEFAULT 'equal', -- 'equal', 'by_dishes', 'custom'
      members TEXT DEFAULT '[]', -- JSON array of member objects
      votes TEXT DEFAULT '{}', -- JSON object of food votes
      bill_splits TEXT DEFAULT '[]', -- JSON array of per-member split receipts
      status TEXT DEFAULT 'active', -- 'active', 'settled'
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS reviews_sentiment (
      id TEXT PRIMARY KEY,
      restaurant_id TEXT UNIQUE NOT NULL,
      positive_summary TEXT,
      negative_summary TEXT,
      popular_mentions TEXT DEFAULT '[]',
      FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE
    );

    -- NEXT-GEN MOOD2FOOD MODULE TABLES
    CREATE TABLE IF NOT EXISTS food_dna (
      id TEXT PRIMARY KEY,
      user_id TEXT UNIQUE NOT NULL,
      cuisines_breakdown TEXT DEFAULT '{"South Indian": 32, "Chinese": 21, "Fast Food": 18, "Italian": 15, "Desserts": 14}',
      spice_tolerance TEXT DEFAULT '🌶️🌶️🌶️ (High)',
      sweet_preference TEXT DEFAULT 'High',
      savory_preference TEXT DEFAULT 'High',
      avg_budget REAL DEFAULT 350,
      preferred_distance REAL DEFAULT 3.2,
      skipped_dishes TEXT DEFAULT '[]',
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS food_swipes (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      food_id TEXT NOT NULL,
      action TEXT NOT NULL, -- 'like', 'skip', 'save'
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (food_id) REFERENCES food_items(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS food_journal (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      meal_name TEXT NOT NULL,
      restaurant_name TEXT,
      mood TEXT NOT NULL,
      rating REAL DEFAULT 5.0,
      photo_url TEXT,
      notes TEXT,
      logged_date TEXT DEFAULT CURRENT_DATE,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS social_posts (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      user_name TEXT NOT NULL,
      user_avatar TEXT,
      dish_name TEXT NOT NULL,
      restaurant_name TEXT,
      image_url TEXT,
      caption TEXT NOT NULL,
      likes_count INTEGER DEFAULT 0,
      comments_count INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS food_challenges (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      total_days INTEGER DEFAULT 7,
      current_day INTEGER DEFAULT 1,
      badge_reward TEXT NOT NULL,
      is_completed BOOLEAN DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS zero_decisions (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      recommended_food_id TEXT NOT NULL,
      action_taken TEXT DEFAULT 'Accepted', -- 'Accepted', 'Changed', 'Surprise Me'
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS waitlists (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      restaurant_id TEXT NOT NULL,
      party_size INTEGER DEFAULT 2,
      estimated_wait_mins INTEGER DEFAULT 20,
      status TEXT DEFAULT 'Waiting', -- 'Waiting', 'Notified', 'Seated', 'Cancelled'
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS delivery_partners (
      id TEXT PRIMARY KEY,
      user_id TEXT UNIQUE,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      vehicle_type TEXT DEFAULT 'Bike',
      vehicle_number TEXT,
      status TEXT DEFAULT 'Offline', -- 'Online', 'Offline', 'On Delivery'
      current_lat REAL DEFAULT 11.6643,
      current_lng REAL DEFAULT 78.1460,
      rating REAL DEFAULT 4.8,
      total_deliveries INTEGER DEFAULT 0,
      earnings_today REAL DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS food_budgets (
      id TEXT PRIMARY KEY,
      user_id TEXT UNIQUE NOT NULL,
      daily_budget REAL DEFAULT 300,
      weekly_budget REAL DEFAULT 1500,
      daily_spent REAL DEFAULT 0,
      weekly_spent REAL DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    -- MOOD2FOOD AI 4.0 SCHEMAS
    CREATE TABLE IF NOT EXISTS food_memories_v2 (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      memory_type TEXT NOT NULL, -- 'explicit', 'learned', 'temporary'
      category TEXT DEFAULT 'general',
      content TEXT NOT NULL,
      confidence REAL DEFAULT 1.0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS craving_predictions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      predicted_dish TEXT NOT NULL,
      predicted_cuisine TEXT NOT NULL,
      confidence REAL DEFAULT 85.0,
      reason TEXT NOT NULL,
      feedback_status TEXT DEFAULT 'pending', -- 'pending', 'loved', 'good', 'not_for_me', 'incorrect', 'different'
      weather TEXT DEFAULT 'clear',
      day_of_week TEXT DEFAULT 'Friday',
      time_slot TEXT DEFAULT 'Evening',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS daily_food_plans (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      plan_date TEXT DEFAULT CURRENT_DATE,
      plan_data TEXT NOT NULL, -- JSON { breakfast, morning_snack, lunch, evening_snack, dinner }
      total_calories INTEGER DEFAULT 2000,
      total_cost REAL DEFAULT 450,
      goals TEXT DEFAULT '[]',
      status TEXT DEFAULT 'active',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS weekly_food_plans (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      start_date TEXT DEFAULT CURRENT_DATE,
      plan_data TEXT NOT NULL, -- JSON 7 days x 4 meals
      total_budget REAL DEFAULT 3000,
      dietary_pref TEXT DEFAULT 'both',
      locked_meals TEXT DEFAULT '[]',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS food_trips (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      destination TEXT NOT NULL,
      days_count INTEGER DEFAULT 2,
      budget REAL DEFAULT 2000,
      itinerary TEXT NOT NULL, -- JSON itinerary by day
      status TEXT DEFAULT 'planned',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS ai_logs (
      id TEXT PRIMARY KEY,
      request_id TEXT UNIQUE NOT NULL,
      feature_name TEXT NOT NULL,
      model_provider TEXT DEFAULT 'heuristic_fallback',
      latency_ms INTEGER DEFAULT 45,
      token_usage INTEGER DEFAULT 120,
      status TEXT DEFAULT 'success',
      prompt_snippet TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS feature_flags (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      description TEXT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS receipt_scans (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      restaurant_name TEXT,
      scan_date TEXT DEFAULT CURRENT_DATE,
      items TEXT NOT NULL, -- JSON array
      total_amount REAL DEFAULT 0,
      tax_amount REAL DEFAULT 0,
      verified BOOLEAN DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);

  try {
    db.exec('ALTER TABLE food_items ADD COLUMN restaurant_id TEXT;');
  } catch (e) {
    // Column already exists
  }

  const bookingCols = [
    'ALTER TABLE restaurant_tables ADD COLUMN table_charge REAL DEFAULT 100;',
    'ALTER TABLE bookings ADD COLUMN deposit_percentage INTEGER DEFAULT 20;',
    'ALTER TABLE bookings ADD COLUMN deposit_amount REAL DEFAULT 0;',
    'ALTER TABLE bookings ADD COLUMN estimated_bill_amount REAL DEFAULT 0;',
    'ALTER TABLE bookings ADD COLUMN payment_status TEXT DEFAULT "Paid";',
    'ALTER TABLE bookings ADD COLUMN payment_transaction_id TEXT;',
    'ALTER TABLE bookings ADD COLUMN payment_method TEXT DEFAULT "UPI";',
    'ALTER TABLE bookings ADD COLUMN pre_ordered_dishes TEXT DEFAULT "[]";',
    'ALTER TABLE bookings ADD COLUMN end_time TEXT;',
    'ALTER TABLE bookings ADD COLUMN table_charge REAL DEFAULT 100;',
    'ALTER TABLE dining_groups ADD COLUMN restaurant_id TEXT;',
    'ALTER TABLE dining_groups ADD COLUMN table_id TEXT;',
    'ALTER TABLE dining_groups ADD COLUMN booking_id TEXT;',
    'ALTER TABLE dining_groups ADD COLUMN total_amount REAL DEFAULT 0;',
    'ALTER TABLE dining_groups ADD COLUMN split_mode TEXT DEFAULT "equal";',
    'ALTER TABLE dining_groups ADD COLUMN bill_splits TEXT DEFAULT "[]";',
    'ALTER TABLE dining_groups ADD COLUMN status TEXT DEFAULT "active";',
    'ALTER TABLE restaurants ADD COLUMN is_student_friendly BOOLEAN DEFAULT 1;',
    'ALTER TABLE restaurants ADD COLUMN is_romantic BOOLEAN DEFAULT 0;'
  ];
  bookingCols.forEach(sql => {
    try { db.exec(sql); } catch (e) {}
  });

  const defaultFlags = [
    ['FEATURE_AI_COMPANION', 'true', 'AI Conversational Companion feature'],
    ['FEATURE_CRAVING_V2', 'true', 'Smart Craving Prediction 2.0 Engine'],
    ['FEATURE_MENU_AI', 'true', 'AI Menu Scanner and Intelligence'],
    ['FEATURE_GROUP_DINING', 'true', 'Social Dining consensus and preference matching'],
    ['FEATURE_FOOD_SCANNER', 'true', 'AI Food Photo Recognition'],
    ['FEATURE_FOOD_BRAIN_4', 'true', 'Food Brain 4.0 18-Engine Intelligence Architecture'],
    ['FEATURE_DAILY_PLANNER', 'true', 'AI Daily Food Planner'],
    ['FEATURE_WEEKLY_PLANNER', 'true', 'AI 7-Day Food Planner'],
    ['FEATURE_RESTAURANT_INTEL', 'true', 'AI Restaurant Intelligence and Ambiance scoring'],
    ['FEATURE_OCCASION_PLANNER', 'true', 'AI Date & Special Occasion Dining'],
    ['FEATURE_FOOD_TRIP', 'true', 'AI Destination Food Trip Itinerary Planner'],
    ['FEATURE_SMART_GROCERY', 'true', 'Smart Grocery budget and list optimizer'],
    ['FEATURE_LEFTOVER_AI', 'true', 'Leftover Pantry Intelligence Engine'],
    ['FEATURE_COOK_MODE', 'true', 'Interactive Step-by-Step Cooking Assistant'],
    ['FEATURE_DINING_MODE', 'true', 'Real-time In-Restaurant Dining Mode'],
    ['FEATURE_COMMAND_CENTER', 'true', 'Global AI Command Center']
  ];

  const stmt = db.prepare('INSERT OR IGNORE INTO feature_flags (key, value, description) VALUES (?, ?, ?)');
  defaultFlags.forEach(([k, v, d]) => {
    try { stmt.run(k, v, d); } catch (e) {}
  });
}

// MongoDB Hybrid Integration Setup
let mongoClient = null;
let mongoDb = null;
if (process.env.MONGODB_URI) {
  try {
    const { MongoClient } = require('mongodb');
    mongoClient = new MongoClient(process.env.MONGODB_URI);
    mongoClient.connect().then(client => {
      mongoDb = client.db('mood2food');
      console.log('🍃 Connected to MongoDB instance successfully.');
    }).catch(err => {
      console.warn('⚠️ MongoDB connection attempt failed, using SQLite database:', err.message);
    });
  } catch (err) {
    console.warn('⚠️ MongoDB driver initialization skipped, running on SQLite.');
  }
}

// Database helper functions
const dbHelper = {
  all(query, params = []) {
    const stmt = db.prepare(query);
    return stmt.all(...params);
  },
  get(query, params = []) {
    const stmt = db.prepare(query);
    return stmt.get(...params);
  },
  run(query, params = []) {
    const stmt = db.prepare(query);
    return stmt.run(...params);
  },
  exec(sql) {
    return db.exec(sql);
  },
  getMongoDb() {
    return mongoDb;
  },
  initDatabase
};

initDatabase();

module.exports = dbHelper;

