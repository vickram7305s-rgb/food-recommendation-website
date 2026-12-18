const mealPlannerService = require('../services/mealPlannerService');
const groceryService = require('../services/groceryService');
const db = require('../db/database');
const crypto = require('crypto');

async function generateMealPlan(req, res, next) {
  try {
    const userId = req.user ? req.user.id : null;
    let preferences = {};

    if (userId) {
      preferences = db.get('SELECT * FROM user_preferences WHERE user_id = ?', [userId]) || {};
    }

    const planData = mealPlannerService.generateWeeklyPlan(preferences);
    const groceryData = groceryService.generateGroceryListFromPlan(planData);

    let planId = crypto.randomUUID();
    if (userId) {
      db.run('INSERT INTO meal_plans (id, user_id, title, plan_data) VALUES (?, ?, ?, ?)', [
        planId, userId, 'My 7-Day AI Meal Plan', JSON.stringify(planData)
      ]);
      db.run('INSERT INTO grocery_lists (id, user_id, meal_plan_id, items) VALUES (?, ?, ?, ?)', [
        crypto.randomUUID(), userId, planId, JSON.stringify(groceryData)
      ]);
    }

    return res.json({
      success: true,
      data: {
        plan_id: planId,
        weekly_plan: planData,
        grocery_list: groceryData
      }
    });
  } catch (err) {
    next(err);
  }
}

async function getSavedMealPlan(req, res, next) {
  try {
    const userId = req.user.id;
    const plan = db.get('SELECT * FROM meal_plans WHERE user_id = ? ORDER BY created_at DESC LIMIT 1', [userId]);

    if (!plan) {
      return res.json({ success: true, data: null });
    }

    const grocery = db.get('SELECT items FROM grocery_lists WHERE meal_plan_id = ?', [plan.id]);

    return res.json({
      success: true,
      data: {
        plan_id: plan.id,
        title: plan.title,
        weekly_plan: JSON.parse(plan.plan_data || '[]'),
        grocery_list: grocery ? JSON.parse(grocery.items || '{}') : {}
      }
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  generateMealPlan,
  getSavedMealPlan
};
