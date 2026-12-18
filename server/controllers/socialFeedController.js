const db = require('../db/database');

// GET /api/social/posts
exports.getSocialPosts = (req, res) => {
  try {
    let posts = db.all('SELECT * FROM social_posts ORDER BY created_at DESC');

    if (posts.length === 0) {
      posts = [
        {
          id: 'sp_1',
          user_id: 'u_101',
          user_name: 'Ananya Sharma',
          user_avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya',
          dish_name: 'Wood-Fired Truffle Pizza',
          restaurant_name: 'Trattoria Bella Italia',
          image_url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500',
          caption: 'Tried the truffle pizza today after a long day at work! Absolutely divine 🍕❤️ #Mood2Food',
          likes_count: 24,
          comments_count: 5,
          created_at: new Date(Date.now() - 3600000 * 3).toISOString()
        },
        {
          id: 'sp_2',
          user_id: 'u_102',
          user_name: 'Vikram Ramachandran',
          user_avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram',
          dish_name: 'Schezwan Dragon Noodles',
          restaurant_name: 'Dragon Wok House',
          image_url: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500',
          caption: 'Super spicy noodles to kickstart the weekend! 🔥🍜 #FoodExplorer',
          likes_count: 42,
          comments_count: 8,
          created_at: new Date(Date.now() - 3600000 * 8).toISOString()
        }
      ];
    }

    return res.json({ success: true, posts });
  } catch (err) {
    console.error('Error fetching social posts:', err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

// POST /api/social/posts
exports.createPost = (req, res) => {
  try {
    const userId = req.user ? req.user.id : 'demo_user_1';
    const userName = req.user ? req.user.name : 'Foodie Guest';
    const { dish_name, restaurant_name, image_url, caption } = req.body;

    if (!dish_name || !caption) {
      return res.status(400).json({ success: false, message: 'Dish name and caption are required' });
    }

    const id = 'sp_' + Date.now();
    db.run(
      `INSERT INTO social_posts (id, user_id, user_name, user_avatar, dish_name, restaurant_name, image_url, caption)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        userId,
        userName,
        `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(userName)}`,
        dish_name,
        restaurant_name || 'Favorite Spot',
        image_url || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500',
        caption
      ]
    );

    return res.json({ success: true, message: 'Post created successfully', id });
  } catch (err) {
    console.error('Error creating social post:', err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

// GET /api/social/challenges
exports.getChallenges = (req, res) => {
  try {
    const challenges = [
      {
        id: 'ch_1',
        title: '7-Day Global Cuisine Challenge',
        category: 'Cuisine Discovery',
        total_days: 7,
        current_day: 4,
        badge_reward: '🌎 Cuisine Traveler',
        is_completed: false,
        days_schedule: [
          { day: 1, cuisine: 'Indian', completed: true },
          { day: 2, cuisine: 'Chinese', completed: true },
          { day: 3, cuisine: 'Italian', completed: true },
          { day: 4, cuisine: 'Mexican', completed: true },
          { day: 5, cuisine: 'Arabian', completed: false },
          { day: 6, cuisine: 'Thai', completed: false },
          { day: 7, cuisine: 'Dessert Feast', completed: false }
        ]
      },
      {
        id: 'ch_2',
        title: '5-Day Comfort Food Explorer',
        category: 'Mood Healing',
        total_days: 5,
        current_day: 5,
        badge_reward: '🏆 Food Explorer',
        is_completed: true,
        days_schedule: []
      }
    ];

    const badges = [
      { title: '🏆 Food Explorer', icon: '🏆', desc: 'Tried 10 different culinary dishes' },
      { title: '🌎 Cuisine Traveler', icon: '🌎', desc: 'Explored 5 international cuisines' },
      { title: '👨‍🍳 Home Chef', icon: '👨‍🍳', desc: 'Cooked 3 recipes from Pantry AI' },
      { title: '🍜 Noodle Master', icon: '🍜', desc: 'Ordered 5 Asian noodle specialties' }
    ];

    return res.json({ success: true, challenges, badges });
  } catch (err) {
    console.error('Error fetching challenges:', err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};
