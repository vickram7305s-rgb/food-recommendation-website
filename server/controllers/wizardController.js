const db = require('../db/database');
const recommendationEngine = require('../services/recommendationEngine');
const nlpService = require('../services/nlpService');
const weatherService = require('../services/weatherService');

// Wizard Step-by-Step Recommendation Processor
async function processWizard(req, res) {
  try {
    const {
      mood = 'happy',
      cuisine = 'Any',
      budget = 400,
      distance = 5,
      context = 'Solo',
      diet = 'no_preference',
      spicePreference = 'medium',
      rawText = ''
    } = req.body;

    // Parse NLP text if raw text provided
    const moodAnalysis = rawText
      ? nlpService.analyzeMood(rawText)
      : nlpService.analyzeMood(mood);

    const allFoods = db.all('SELECT * FROM food_items');
    const preferences = {
      dietary_type: diet,
      cuisines: cuisine !== 'Any' ? [cuisine] : [],
      spice_preference: spicePreference,
      max_prep_time: 60,
      max_calories: 1200
    };

    const results = recommendationEngine.recommend(allFoods, moodAnalysis, preferences, [], []);

    // Filter by budget & distance if available
    const filtered = results.filter(r => {
      const price = typeof r.food.price === 'number' ? r.food.price : r.food.calories || 250;
      return price <= budget;
    });

    const finalRecommendations = (filtered.length > 0 ? filtered : results).slice(0, 6);
    const weather = await weatherService.getWeatherContext();

    return res.json({
      success: true,
      mood_analysis: moodAnalysis,
      weather_context: weather,
      recommendations: finalRecommendations.map(r => ({
        ...r.food,
        match_score: r.match_score,
        why_this: r.match_breakdown.reasons
      }))
    });
  } catch (err) {
    console.error('Error in wizard controller:', err);
    return res.status(500).json({ success: false, message: 'Wizard processing failed' });
  }
}

// Smart Budget Meal Combinator (Main + Side + Drink + Dessert)
async function combineBudgetMeal(req, res) {
  try {
    const targetBudget = parseFloat(req.query.budget || req.body.budget) || 500;
    const diet = (req.query.diet || req.body.diet || 'no_preference').toLowerCase();

    let foods = db.all('SELECT * FROM food_items');
    if (diet === 'vegetarian') {
      foods = foods.filter(f => f.vegetarian);
    } else if (diet === 'vegan') {
      foods = foods.filter(f => f.vegan);
    }

    const mains = foods.filter(f => f.meal_type === 'lunch' || f.meal_type === 'dinner' || f.category === 'Main Course' || f.category === 'Biryani');
    const sides = foods.filter(f => f.meal_type === 'snack' || f.category === 'Starters' || f.category === 'Fast Food');
    const drinks = foods.filter(f => f.meal_type === 'beverage' || f.category === 'Beverages');

    const selectedMain = mains[0] || foods[0] || { name: 'Special Biryani', price: 280 };
    const mainPrice = typeof selectedMain.price === 'number' ? selectedMain.price : 280;

    const remaining1 = targetBudget - mainPrice;
    const selectedSide = sides.find(s => (s.price || 120) <= remaining1) || { name: 'Garlic Bread', price: 100 };
    const sidePrice = typeof selectedSide.price === 'number' ? selectedSide.price : 100;

    const remaining2 = remaining1 - sidePrice;
    const selectedDrink = drinks.find(d => (d.price || 70) <= remaining2) || { name: 'Fresh Mint Cooler', price: 60 };
    const drinkPrice = typeof selectedDrink.price === 'number' ? selectedDrink.price : 60;

    const totalSpent = mainPrice + sidePrice + drinkPrice;
    const unspent = Math.max(0, targetBudget - totalSpent);

    return res.json({
      success: true,
      target_budget: targetBudget,
      combo: {
        main: { ...selectedMain, calculated_price: mainPrice },
        side: { ...selectedSide, calculated_price: sidePrice },
        drink: { ...selectedDrink, calculated_price: drinkPrice }
      },
      total_spent: totalSpent,
      remaining_savings: unspent
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
}

// AI Food Substitution Suggestion
async function getSubstitutions(req, res) {
  try {
    const { dishName, desiredGoal } = req.body; // e.g. dishName: "Chicken Biryani", desiredGoal: "vegetarian" or "low-calorie"
    const goal = (desiredGoal || 'vegetarian').toLowerCase();

    const allFoods = db.all('SELECT * FROM food_items');
    let substitutes = [];

    if (goal.includes('veg')) {
      substitutes = allFoods.filter(f => f.vegetarian && (f.name.toLowerCase().includes('paneer') || f.name.toLowerCase().includes('mushroom') || f.name.toLowerCase().includes('veg')));
    } else if (goal.includes('low') || goal.includes('calorie')) {
      substitutes = allFoods.filter(f => f.calories <= 400);
    } else {
      substitutes = allFoods.slice(0, 4);
    }

    return res.json({
      success: true,
      original_dish: dishName || 'Requested Dish',
      desired_goal: desiredGoal,
      substitutes: substitutes.slice(0, 4).map(f => ({
        id: f.id,
        name: f.name,
        calories: f.calories,
        reason: `Great ${goal} alternative with rich flavors!`
      }))
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
}

module.exports = {
  processWizard,
  combineBudgetMeal,
  getSubstitutions
};
