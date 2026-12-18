/**
 * 7-Day AI Meal Planner & Variety Engine for Mood to Food
 */

const db = require('../db/database');

class MealPlannerService {
  generateWeeklyPlan(userPreferences = {}) {
    const allFoods = db.all('SELECT * FROM food_items').map(f => ({
      ...f,
      vegetarian: Boolean(f.vegetarian),
      vegan: Boolean(f.vegan),
      ingredients: JSON.parse(f.ingredients || '[]')
    }));

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const mealTypes = ['Breakfast', 'Lunch', 'Snack', 'Dinner'];

    const userDiet = userPreferences?.dietary_type || 'no_preference';

    // Filter compliant foods
    const filtered = allFoods.filter(f => {
      if (userDiet === 'vegetarian' && !f.vegetarian) return false;
      if (userDiet === 'vegan' && !f.vegan) return false;
      return true;
    });

    const weeklyPlan = [];

    days.forEach((day, dayIdx) => {
      const dayMeals = [];

      mealTypes.forEach((mealType) => {
        // Pick food matching mealType or category
        let options = filtered.filter(f => f.meal_type.toLowerCase() === mealType.toLowerCase());
        if (options.length === 0) options = filtered;

        const selected = options[(dayIdx + mealTypes.indexOf(mealType)) % options.length];

        dayMeals.push({
          meal_type: mealType,
          food_id: selected.id,
          food_name: selected.name,
          image_url: selected.image_url,
          cuisine: selected.cuisine,
          calories: selected.calories,
          protein: selected.protein,
          preparation_time: selected.preparation_time,
          ingredients: selected.ingredients
        });
      });

      weeklyPlan.push({
        day,
        meals: dayMeals
      });
    });

    return weeklyPlan;
  }
}

module.exports = new MealPlannerService();
