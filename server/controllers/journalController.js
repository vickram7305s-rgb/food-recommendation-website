const db = require('../db/database');

// GET /api/journal
exports.getJournalEntries = (req, res) => {
  try {
    const userId = req.user ? req.user.id : 'demo_user_1';

    let entries = db.all('SELECT * FROM food_journal WHERE user_id = ? ORDER BY created_at DESC', [userId]);

    if (entries.length === 0) {
      // Seed realistic default entries
      entries = [
        {
          id: 'j_1',
          user_id: userId,
          meal_name: 'Hyderabadi Dum Biryani',
          restaurant_name: 'Spice Garden Fine Dine',
          mood: 'Happy 😊',
          rating: 4.8,
          photo_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500',
          notes: 'Extremely flavorful and perfectly spiced rice.',
          logged_date: new Date(Date.now() - 86400000 * 2).toISOString().split('T')[0],
          created_at: new Date(Date.now() - 86400000 * 2).toISOString()
        },
        {
          id: 'j_2',
          user_id: userId,
          meal_name: 'Crispy Ghee Roast Dosa',
          restaurant_name: 'Sri Annapoorna Comforts',
          mood: 'Relaxed 😌',
          rating: 4.9,
          photo_url: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500',
          notes: 'Golden crisp dosa with hot coconut chutney and sambar.',
          logged_date: new Date(Date.now() - 86400000 * 7).toISOString().split('T')[0],
          created_at: new Date(Date.now() - 86400000 * 7).toISOString()
        }
      ];
    }

    const aiInsights = [
      "You tend to explore new cuisines on weekends.",
      "You frequently choose spicy dishes when feeling Energetic.",
      "Your overall satisfaction rate with South Indian meals is 98%."
    ];

    return res.json({ success: true, entries, ai_insights: aiInsights });
  } catch (err) {
    console.error('Error fetching food journal:', err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

// POST /api/journal
exports.addJournalEntry = (req, res) => {
  try {
    const userId = req.user ? req.user.id : 'demo_user_1';
    const { meal_name, restaurant_name, mood, rating, photo_url, notes, logged_date } = req.body;

    if (!meal_name || !mood) {
      return res.status(400).json({ success: false, message: 'Meal name and mood are required' });
    }

    const id = 'j_' + Date.now();
    const date = logged_date || new Date().toISOString().split('T')[0];

    db.run(
      `INSERT INTO food_journal (id, user_id, meal_name, restaurant_name, mood, rating, photo_url, notes, logged_date)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, userId, meal_name, restaurant_name || 'Home Cooked / Restaurant', mood, rating || 5.0, photo_url || '', notes || '', date]
    );

    return res.json({ success: true, message: 'Journal entry created', id });
  } catch (err) {
    console.error('Error adding journal entry:', err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

// GET /api/journal/time-machine
exports.getFoodTimeMachine = (req, res) => {
  try {
    const timeMachineData = {
      one_month_ago: {
        date: "1 Month Ago",
        meal: "Authentic Thin Crust Margherita Pizza",
        restaurant: "Trattoria Bella Italia",
        rating: 4.7
      },
      most_visited_restaurant: {
        name: "Sri Annapoorna Comforts",
        visits: 12,
        favorite_dish: "Ghee Roast Dosa"
      },
      first_saved_dish: {
        name: "Schezwan Chicken Noodles",
        date: "2026-01-15"
      }
    };

    return res.json({ success: true, time_machine: timeMachineData });
  } catch (err) {
    console.error('Error fetching Food Time Machine:', err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};
