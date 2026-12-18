/**
 * Smart Grocery List Categorization & Aggregation Engine for Mood to Food
 */

class GroceryService {
  generateGroceryListFromPlan(weeklyPlan = []) {
    const rawIngredients = [];

    weeklyPlan.forEach(dayObj => {
      dayObj.meals?.forEach(meal => {
        if (Array.isArray(meal.ingredients)) {
          rawIngredients.push(...meal.ingredients);
        }
      });
    });

    const frequencyMap = new Map();
    rawIngredients.forEach(item => {
      const clean = item.trim();
      const count = frequencyMap.get(clean) || 0;
      frequencyMap.set(clean, count + 1);
    });

    const categorizedList = {
      Vegetables: [],
      Dairy: [],
      Grains: [],
      Protein: [],
      Spices: [],
      Other: []
    };

    for (const [ingredient, qty] of frequencyMap.entries()) {
      const lower = ingredient.toLowerCase();
      const itemObj = { name: ingredient, quantity: qty, checked: false };

      if (lower.includes('tomato') || lower.includes('onion') || lower.includes('garlic') || lower.includes('spinach') || lower.includes('pepper') || lower.includes('mushroom')) {
        categorizedList.Vegetables.push(itemObj);
      } else if (lower.includes('milk') || lower.includes('cheese') || lower.includes('butter') || lower.includes('cream') || lower.includes('yogurt')) {
        categorizedList.Dairy.push(itemObj);
      } else if (lower.includes('rice') || lower.includes('oats') || lower.includes('flour') || lower.includes('bread') || lower.includes('pasta') || lower.includes('noodle')) {
        categorizedList.Grains.push(itemObj);
      } else if (lower.includes('tofu') || lower.includes('egg') || lower.includes('lentil') || lower.includes('chickpea') || lower.includes('salmon') || lower.includes('paneer')) {
        categorizedList.Protein.push(itemObj);
      } else if (lower.includes('turmeric') || lower.includes('cumin') || lower.includes('chili') || lower.includes('pepper') || lower.includes('cinnamon') || lower.includes('basil')) {
        categorizedList.Spices.push(itemObj);
      } else {
        categorizedList.Other.push(itemObj);
      }
    }

    return categorizedList;
  }
}

module.exports = new GroceryService();
