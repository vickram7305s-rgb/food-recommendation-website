const db = require('../db/database');
const crypto = require('crypto');

async function getBudget(req, res, next) {
  try {
    const userId = req.user.id;
    let budget = db.get('SELECT * FROM food_budgets WHERE user_id = ?', [userId]);

    if (!budget) {
      const budgetId = crypto.randomUUID();
      db.run(
        `INSERT INTO food_budgets (id, user_id, daily_budget, weekly_budget, daily_spent, weekly_spent)
         VALUES (?, ?, 300, 1500, 0, 0)`,
        [budgetId, userId]
      );
      budget = db.get('SELECT * FROM food_budgets WHERE user_id = ?', [userId]);
    }

    const dailyRemaining = Math.max(0, budget.daily_budget - budget.daily_spent);
    const weeklyRemaining = Math.max(0, budget.weekly_budget - budget.weekly_spent);

    return res.json({
      success: true,
      data: {
        ...budget,
        daily_remaining: dailyRemaining,
        weekly_remaining: weeklyRemaining,
        is_daily_exceeded: budget.daily_spent > budget.daily_budget,
        is_weekly_exceeded: budget.weekly_spent > budget.weekly_budget
      }
    });
  } catch (err) {
    next(err);
  }
}

async function updateBudget(req, res, next) {
  try {
    const userId = req.user.id;
    const { daily_budget, weekly_budget } = req.body;

    const daily = parseFloat(daily_budget) || 300;
    const weekly = parseFloat(weekly_budget) || 1500;

    let budget = db.get('SELECT * FROM food_budgets WHERE user_id = ?', [userId]);
    if (!budget) {
      const budgetId = crypto.randomUUID();
      db.run(
        `INSERT INTO food_budgets (id, user_id, daily_budget, weekly_budget, daily_spent, weekly_spent)
         VALUES (?, ?, ?, ?, 0, 0)`,
        [budgetId, userId, daily, weekly]
      );
    } else {
      db.run(
        `UPDATE food_budgets SET daily_budget = ?, weekly_budget = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?`,
        [daily, weekly, userId]
      );
    }

    budget = db.get('SELECT * FROM food_budgets WHERE user_id = ?', [userId]);
    return res.json({
      success: true,
      data: budget
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getBudget,
  updateBudget
};
