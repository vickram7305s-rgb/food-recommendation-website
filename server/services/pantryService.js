/**
 * Pantry & Leftover Cooking Service for Mood to Food
 * 
 * Features:
 * - Pantry ingredient inventory matching against food database recipes
 * - Missing ingredients calculation & match percentage
 * - Leftover dish transformation ideas (e.g. Rice + Veggies -> Fried Rice)
 * - Reliable food storage safety guidelines
 */

const db = require('../db/database');

const LEFTOVER_TRANSFORMATIONS = [
  {
    leftovers: ["rice", "vegetables"],
    suggested_dish: "Kimchi & Veggie Stir-Fried Rice",
    instructions: "Sauté leftover rice with chopped vegetables, sesame oil, soy sauce, and a splash of chili paste.",
    storage_tip: "Cooked rice should be cooled quickly and refrigerated at ≤ 40°F (4°C) for a maximum of 3-4 days."
  },
  {
    leftovers: ["bread", "cheese", "tomatoes"],
    suggested_dish: "Garlic Tomato Bruschetta or Grilled Cheese",
    instructions: "Toast bread slices, rub with raw garlic, top with diced tomatoes, olive oil, and melted cheese.",
    storage_tip: "Refrigerate cut tomatoes in air-tight container and consume within 2-3 days."
  },
  {
    leftovers: ["chicken", "rice", "curry paste"],
    suggested_dish: "Quick Chicken Curry Soup Bowl",
    instructions: "Shred leftover cooked chicken, simmer in broth with coconut milk and curry paste, pour over warm rice.",
    storage_tip: "Cooked chicken should be stored in an airtight container for up to 3-4 days."
  }
];

class PantryService {
  /**
   * Matches available ingredients against food catalog
   * @param {Array} userIngredients List of available ingredient strings
   */
  matchPantryRecipes(userIngredients = []) {
    if (!Array.isArray(userIngredients) || userIngredients.length === 0) {
      return [];
    }

    const normalizedUser = userIngredients.map(i => i.toLowerCase().trim());
    const allFoodsRaw = db.all('SELECT * FROM food_items');

    const matchedResults = [];

    for (const food of allFoodsRaw) {
      const foodIngredients = JSON.parse(food.ingredients || '[]').map(i => i.toLowerCase().trim());
      
      if (foodIngredients.length === 0) continue;

      let matchedCount = 0;
      const missingIngredients = [];

      for (const ing of foodIngredients) {
        const isMatched = normalizedUser.some(u => ing.includes(u) || u.includes(ing));
        if (isMatched) {
          matchedCount++;
        } else {
          missingIngredients.push(ing);
        }
      }

      const matchPct = Math.round((matchedCount / foodIngredients.length) * 100);

      if (matchedCount > 0) {
        matchedResults.push({
          food: {
            ...food,
            vegetarian: Boolean(food.vegetarian),
            vegan: Boolean(food.vegan),
            mood_tags: JSON.parse(food.mood_tags || '[]'),
            ingredients: JSON.parse(food.ingredients || '[]'),
            allergens: JSON.parse(food.allergens || '[]')
          },
          matched_ingredients_count: matchedCount,
          total_ingredients_count: foodIngredients.length,
          pantry_match_percentage: matchPct,
          missing_ingredients: missingIngredients
        });
      }
    }

    return matchedResults.sort((a, b) => b.pantry_match_percentage - a.pantry_match_percentage);
  }

  /**
   * Recommends leftover transformations
   */
  transformLeftovers(leftoverIngredients = []) {
    const normalized = leftoverIngredients.map(i => i.toLowerCase().trim());

    const suggestions = LEFTOVER_TRANSFORMATIONS.filter(t => 
      t.leftovers.some(l => normalized.includes(l))
    );

    return suggestions.length > 0 ? suggestions : LEFTOVER_TRANSFORMATIONS;
  }
}

module.exports = new PantryService();
