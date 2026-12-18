/**
 * Hybrid Recommendation Engine for Mood to Food
 * 
 * Multi-factor Weighted Scoring Algorithm:
 * 1. Mood Compatibility (35%)
 * 2. Dietary Compliance (20% - Hard filter + Compliance bonus)
 * 3. Cuisine Preference (15%)
 * 4. Personal History & Ratings (15%)
 * 5. Nutritional & Prep Time Fit (10%)
 * 6. Popularity & Rating (5%)
 * 
 * Hard Constraints:
 * - Vegetarian / Vegan restrictions strictly eliminate non-compliant foods.
 * - Allergen & avoided ingredient matches strictly eliminate non-compliant foods.
 */

const DEFAULT_WEIGHTS = {
  mood: 0.35,
  diet: 0.20,
  cuisine: 0.15,
  history: 0.15,
  nutrition: 0.10,
  rating: 0.05
};

class RecommendationEngine {
  /**
   * Generates scored recommendations for a list of food items given mood analysis and user preferences
   * @param {Array} foods List of all available food objects
   * @param {Object} moodAnalysis Detected mood object { detected_mood, confidence_score, context_keywords }
   * @param {Object} preferences User preferences { dietary_type, cuisines, avoid_ingredients, spice_preference, max_prep_time, max_calories }
   * @param {Array} userFeedback History of past feedback [{ food_id, rating_score }]
   * @param {Array} savedFoods List of food IDs saved by user
   * @param {Object} customWeights Optional override for default weights
   */
  recommend(foods, moodAnalysis, preferences = {}, userFeedback = [], savedFoods = [], customWeights = {}) {
    const weights = { ...DEFAULT_WEIGHTS, ...customWeights };
    const detectedMood = (moodAnalysis?.detected_mood || "neutral").toLowerCase();

    // Parse user preferences
    const userDiet = preferences?.dietary_type || "no_preference";
    const userCuisines = Array.isArray(preferences?.cuisines) 
      ? preferences.cuisines 
      : JSON.parse(preferences?.cuisines || "[]");
    
    const avoidList = Array.isArray(preferences?.avoid_ingredients)
      ? preferences.avoid_ingredients.map(i => i.toLowerCase())
      : JSON.parse(preferences?.avoid_ingredients || "[]").map(i => i.toLowerCase());

    const maxPrepTime = preferences?.max_prep_time || 60;
    const maxCalories = preferences?.max_calories || 1200;
    const preferredSpice = preferences?.spice_preference || "medium";

    const feedbackMap = new Map();
    userFeedback.forEach(f => feedbackMap.set(f.food_id, f.rating_score));

    const savedSet = new Set(savedFoods);

    const scoredResults = [];

    for (const food of foods) {
      // ----------------------------------------------------
      // STEP 1: HARD CONSTRAINT FILTERING
      // ----------------------------------------------------
      // 1a. Vegetarian / Vegan Exclusion
      if (userDiet === "vegetarian" && !food.vegetarian) continue;
      if (userDiet === "vegan" && !food.vegan) continue;

      // 1b. Allergen & Avoided Ingredients Exclusion
      const foodAllergens = Array.isArray(food.allergens) ? food.allergens : JSON.parse(food.allergens || "[]");
      const foodIngredients = Array.isArray(food.ingredients) ? food.ingredients : JSON.parse(food.ingredients || "[]");

      const hasAllergenConflict = foodAllergens.some(a => avoidList.includes(a.toLowerCase()));
      const hasIngredientConflict = foodIngredients.some(i => avoidList.includes(i.toLowerCase()));

      if (hasAllergenConflict || hasIngredientConflict) continue;

      // ----------------------------------------------------
      // STEP 2: MULTI-FACTOR WEIGHTED SCORING
      // ----------------------------------------------------
      // Factor 1: Mood Match (35%)
      const foodMoodTags = Array.isArray(food.mood_tags) ? food.mood_tags : JSON.parse(food.mood_tags || "[]");
      let moodScore = 40.0;
      if (foodMoodTags.includes(detectedMood)) {
        moodScore = 100.0;
      } else if (foodMoodTags.some(t => this.isRelatedMood(t, detectedMood))) {
        moodScore = 75.0;
      }

      // Factor 2: Dietary Compliance (20%)
      let dietScore = 80.0;
      if (userDiet === "vegetarian" && food.vegetarian) dietScore = 100.0;
      if (userDiet === "vegan" && food.vegan) dietScore = 100.0;

      // Factor 3: Cuisine Preference (15%)
      let cuisineScore = 50.0;
      if (userCuisines.length > 0) {
        if (userCuisines.some(c => c.toLowerCase() === food.cuisine.toLowerCase())) {
          cuisineScore = 100.0;
        }
      } else {
        cuisineScore = 75.0;
      }

      // Factor 4: Personal History & Feedback (15%)
      let historyScore = 70.0;
      if (savedSet.has(food.id)) historyScore += 20.0;
      if (feedbackMap.has(food.id)) {
        const pastRating = feedbackMap.get(food.id); // 1 to 4
        historyScore += (pastRating - 2.5) * 15.0; // rating 4 adds 22.5, rating 1 subtracts 22.5
      }
      historyScore = Math.min(100.0, Math.max(10.0, historyScore));

      // Factor 5: Nutritional & Prep Time Fit (10%)
      let nutritionScore = 80.0;
      if (food.preparation_time <= maxPrepTime) nutritionScore += 10.0;
      if (food.calories <= maxCalories) nutritionScore += 10.0;

      // Spice check penalty if spicy food when mild preferred
      if (preferredSpice === "mild" && (food.spice_level === "spicy" || food.spice_level === "extra_spicy")) {
        nutritionScore -= 25.0;
      }

      // Factor 6: Popularity & Rating (5%)
      const ratingScore = ((food.rating || 4.0) / 5.0) * 100.0;

      // Compute Total Weighted Match Percentage
      const totalScore = (
        (moodScore * weights.mood) +
        (dietScore * weights.diet) +
        (cuisineScore * weights.cuisine) +
        (historyScore * weights.history) +
        (nutritionScore * weights.nutrition) +
        (ratingScore * weights.rating)
      );

      const finalMatchPercentage = +Math.min(99.0, Math.max(50.0, totalScore)).toFixed(1);

      // ----------------------------------------------------
      // STEP 3: TRANSPARENT "WHY THIS?" BREAKDOWN
      // ----------------------------------------------------
      const whyThisReasons = [];

      if (moodScore >= 90) {
        whyThisReasons.push(`Perfectly aligns with your ${detectedMood.toUpperCase()} mood (${food.category})`);
      } else if (moodScore >= 70) {
        whyThisReasons.push(`Good match for your ${detectedMood} mood state`);
      }

      if (cuisineScore >= 90) {
        whyThisReasons.push(`Features your preferred ${food.cuisine} cuisine`);
      }

      if (userDiet !== "no_preference" && dietScore >= 90) {
        whyThisReasons.push(`100% compliant with your ${userDiet} dietary preference`);
      }

      if (savedSet.has(food.id)) {
        whyThisReasons.push(`Saved in your personal favorites`);
      }

      if (whyThisReasons.length === 0) {
        whyThisReasons.push(`Highly rated ${food.cuisine} dish (${food.rating}★)`);
      }

      scoredResults.push({
        food,
        match_score: finalMatchPercentage,
        match_breakdown: {
          mood_score: moodScore,
          diet_score: dietScore,
          cuisine_score: cuisineScore,
          history_score: historyScore,
          nutrition_score: nutritionScore,
          rating_score: ratingScore,
          reasons: whyThisReasons
        }
      });
    }

    // Sort by match score descending
    return scoredResults.sort((a, b) => b.match_score - a.match_score);
  }

  isRelatedMood(tag1, tag2) {
    const clusters = [
      ["stressed", "tired", "sad"],
      ["happy", "excited", "relaxed"],
      ["angry", "bored", "stressed"]
    ];
    return clusters.some(cluster => cluster.includes(tag1) && cluster.includes(tag2));
  }
}

module.exports = new RecommendationEngine();
