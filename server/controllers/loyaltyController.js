const db = require('../db/database');
const crypto = require('crypto');

const loyaltyController = {
  // GET /api/loyalty/quests
  getQuests: (req, res) => {
    try {
      const quests = [
        { id: 'q1', title: 'High-Protein Explorer', desc: 'Log or order a high-protein meal today', reward_xp: 100, completed: true },
        { id: 'q2', title: 'Zero Waste Hero', desc: 'Match 3 pantry ingredients in Recipe Generator', reward_xp: 75, completed: true },
        { id: 'q3', title: 'Group Dining Host', desc: 'Create a group bill splitting room', reward_xp: 150, completed: false },
        { id: 'q4', title: 'Mood Tracker Master', desc: 'Log your current mood vibe', reward_xp: 50, completed: false }
      ];

      res.json({
        success: true,
        user_points: 650,
        user_level: 'Level 4 Foodie Guru',
        current_streak: 5,
        quests
      });
    } catch (err) {
      console.error('Error fetching loyalty quests:', err);
      res.status(500).json({ success: false, error: err.message });
    }
  },

  // POST /api/loyalty/spin-wheel
  spinWheel: (req, res) => {
    try {
      const prizes = [
        { code: 'SPIN20', desc: '20% OFF Your Next Order', discount: 20 },
        { code: 'FREEDESSERT', desc: 'Free Belgian Waffle with Any Meal', discount: 100 },
        { code: 'FREEDELIVERY', desc: 'Free Delivery on Next 3 Orders', discount: 100 },
        { code: 'FLAT100', desc: 'Flat ₹100 Discount', discount: 100 }
      ];

      const wonPrize = prizes[Math.floor(Math.random() * prizes.length)];

      res.json({
        success: true,
        message: `Congratulations! You won: ${wonPrize.desc} 🎉`,
        coupon: wonPrize
      });
    } catch (err) {
      console.error('Error spinning wheel:', err);
      res.status(500).json({ success: false, error: err.message });
    }
  }
};

module.exports = loyaltyController;
