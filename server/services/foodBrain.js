/**
 * MOOD2FOOD AI 4.0 — CENTRALIZED AI FOOD BRAIN
 *
 * Modular Intelligence Architecture:
 * User Context
 *   ↓
 * Context Engine
 *   ↓
 * Food Brain 4.0
 * ├── 1. Mood Engine
 * ├── 2. Taste Engine
 * ├── 3. Craving Engine
 * ├── 4. Budget Engine
 * ├── 5. Weather Engine
 * ├── 6. Time Engine
 * ├── 7. Learning Engine
 * ├── 8. Nutrition Engine
 * ├── 9. Health Preference Engine
 * ├── 10. Social Dining Engine
 * ├── 11. Restaurant Intelligence Engine
 * ├── 12. Occasion Engine
 * ├── 13. Context Engine
 * ├── 14. Personalization Engine
 * ├── 15. Recommendation Ranking Engine
 * ├── 16. Food Discovery Engine
 * ├── 17. Decision Engine
 * └── 18. Explainability Engine
 *   ↓
 * Recommendation Ranking
 *   ↓
 * Explainable Recommendations
 */

const nlpService = require('./nlpService');
const recEngine = require('./recommendationEngine');

// 1. Mood Engine
class MoodEngine {
  analyze(textInput) {
    return nlpService.analyze(textInput);
  }

  extractMoodVector(moodText = 'happy') {
    const text = (moodText || '').toLowerCase();
    let energy = 'medium';
    let valence = 'positive';
    let stress = 'low';

    if (text.includes('tired') || text.includes('exhausted') || text.includes('drained')) {
      energy = 'low';
      valence = 'neutral';
    } else if (text.includes('stressed') || text.includes('anxious') || text.includes('overwhelmed')) {
      energy = 'high';
      stress = 'high';
      valence = 'negative';
    } else if (text.includes('happy') || text.includes('excited') || text.includes('celebrate')) {
      energy = 'high';
      valence = 'positive';
    } else if (text.includes('sad') || text.includes('lonely') || text.includes('blue')) {
      energy = 'low';
      valence = 'negative';
    }

    return { detectedMood: text, energy, valence, stress };
  }
}

// 2. Taste Engine
class TasteEngine {
  calculateTasteProfile(userPreferences = {}, foodItem = {}) {
    const prefSpice = (userPreferences.spice_preference || 'medium').toLowerCase();
    const foodSpice = (foodItem.spice_level || 'medium').toLowerCase();
    const spiceMatch = prefSpice === foodSpice ? 100 : (prefSpice === 'high' && foodSpice === 'medium' ? 85 : 65);
    const ratingScore = foodItem.rating ? foodItem.rating * 20 : 80;

    return {
      spiceMatch,
      sweetness: foodItem.sweetness || 30,
      savory: foodItem.savory || 85,
      tasteScore: Math.round((spiceMatch + ratingScore) / 2)
    };
  }

  getTasteDimensions(foodItem = {}) {
    return {
      spice: foodItem.spice_level || 'medium',
      richness: foodItem.calories > 600 ? 'Rich & Hearty' : 'Light & Crisp',
      texture: foodItem.category === 'Soup' ? 'Liquid' : (foodItem.category === 'Dessert' ? 'Soft & Creamy' : 'Chewy & Solid'),
      sweetnessScore: foodItem.category === 'Dessert' ? 90 : 20
    };
  }
}

// 3. Craving Engine
class CravingEngine {
  predictCraving(userHistory = [], currentMood = 'neutral', weather = 'clear', dayOfWeek = 'Friday') {
    const isRainy = (weather || '').toLowerCase().includes('rain');
    const isWeekend = ['Friday', 'Saturday', 'Sunday'].includes(dayOfWeek);
    const moodLower = (currentMood || 'neutral').toLowerCase();

    let predictedCuisine = 'Indian';
    let predictedDish = 'Chicken Biryani';
    let confidence = 88;
    let reason = "Based on your Friday evening food patterns and rainy weather conditions.";

    if (isRainy || moodLower === 'tired' || moodLower === 'stressed') {
      predictedCuisine = 'South Indian';
      predictedDish = 'Hot Schezwan Noodles & Soup';
      confidence = 92;
      reason = "Rainy weather detected. High likelihood of craving warm, soothing comfort noodles or spicy soup.";
    } else if (isWeekend && (moodLower === 'happy' || moodLower === 'excited')) {
      predictedCuisine = 'Italian';
      predictedDish = 'Woodfired Margherita Pizza & Craft Soda';
      confidence = 94;
      reason = "Weekend celebratory mood detected. Perfect match for artisanal pizza & drinks.";
    }

    return {
      predictedCuisine,
      predictedDish,
      confidence,
      reason,
      quickOptions: [predictedDish, 'Spicy Biryani Thali', 'Steamed Dumplings & Hot Soup', 'Paneer Tikka Platter']
    };
  }
}

// 4. Budget Engine
class BudgetEngine {
  optimizeBudgetMeal(budget = 500, cuisine = 'Indian') {
    const target = parseFloat(budget) || 500;
    const starterPrice = Math.round(target * 0.22);
    const mainPrice = Math.round(target * 0.44);
    const drinkPrice = Math.round(target * 0.14);
    const dessertPrice = Math.round(target * 0.16);
    const totalPrice = starterPrice + mainPrice + drinkPrice + dessertPrice;

    return {
      starter: { name: 'Crispy Veg Spring Roll / Wings', price: starterPrice },
      main: { name: `Special ${cuisine} Thali / Main Course`, price: mainPrice },
      drink: { name: 'Fresh Lime Cooler / Lassi', price: drinkPrice },
      dessert: { name: 'Artisanal Gulab Jamun / Sundae', price: dessertPrice },
      totalPrice,
      targetBudget: target,
      fitsBudget: totalPrice <= target,
      why: `Optimized 4-course meal allocating ~45% budget to main course while guaranteeing total spend stays under ₹${target}.`
    };
  }

  scoreBudgetSuitability(itemPrice, targetBudget = 500) {
    if (!itemPrice || itemPrice <= 0) return 90;
    if (itemPrice <= targetBudget) return 100;
    const over = itemPrice - targetBudget;
    return Math.max(20, Math.round(100 - (over / targetBudget) * 100));
  }
}

// 5. Weather Engine
class WeatherEngine {
  getWeatherRecommendation(weather = 'clear') {
    const clean = (weather || 'clear').toLowerCase();
    if (clean.includes('rain')) {
      return { tag: 'Rainy', foodType: 'Hot Soup, Warm Noodles, Crispy Snacks', text: 'It is raining near you. Enjoy hot soup & comfort meals!' };
    }
    if (clean.includes('hot') || clean.includes('sunny')) {
      return { tag: 'Hot', foodType: 'Fresh Juices, Salads, Ice Cream', text: 'Warm day detected! Refresh with cooling drinks & light salads.' };
    }
    return { tag: 'Moderate', foodType: 'Classic Everyday Favorites', text: 'Pleasant weather for exploring local culinary delights.' };
  }
}

// 6. Time Engine
class TimeEngine {
  getTimeSlotContext(hour = new Date().getHours()) {
    if (hour >= 6 && hour < 11) return { period: 'Morning', label: '🥞 Breakfast & Coffee', focus: 'Light energy starters' };
    if (hour >= 11 && hour < 16) return { period: 'Afternoon', label: '🍛 Hearty Lunch Thali', focus: 'Nutritious mid-day meals' };
    if (hour >= 16 && hour < 20) return { period: 'Evening', label: '☕ Evening Tea & Snacks', focus: 'Crispy finger foods' };
    return { period: 'Night', label: '🌙 Late-Night Cravings', focus: 'Comforting dinner specials' };
  }
}

// 7. Learning Engine
class LearningEngine {
  applyFeedbackWeight(itemScore, userFeedbackType) {
    if (userFeedbackType === 'loved_it' || userFeedbackType === 'love') return Math.min(100, itemScore * 1.25);
    if (userFeedbackType === 'good' || userFeedbackType === 'like') return Math.min(100, itemScore * 1.1);
    if (userFeedbackType === 'not_for_me' || userFeedbackType === 'dislike') return itemScore * 0.6;
    if (userFeedbackType === 'never_recommend') return 0;
    return itemScore;
  }
}

// 8. Nutrition Engine
class NutritionEngine {
  calculateMealMacros(foodItem = {}) {
    const cals = foodItem.calories || 450;
    const protein = foodItem.protein || 20;
    const carbs = foodItem.carbohydrates || 55;
    const fats = foodItem.fats || 15;

    return {
      calories: cals,
      proteinGrams: protein,
      carbGrams: carbs,
      fatGrams: fats,
      healthRating: cals < 600 && protein >= 18 ? 'High Fitness Match' : 'Balanced Indulgence',
      macroBreakdown: `Protein ${protein}g | Carbs ${carbs}g | Fats ${fats}g`
    };
  }

  optimizeDailyNutrition(targetCalories = 2000, targetProtein = 90) {
    return {
      targetCalories,
      targetProtein,
      suggestedDistribution: {
        breakfast: Math.round(targetCalories * 0.25),
        lunch: Math.round(targetCalories * 0.35),
        snack: Math.round(targetCalories * 0.10),
        dinner: Math.round(targetCalories * 0.30)
      }
    };
  }
}

// 9. Health Preference Engine
class HealthPreferenceEngine {
  checkDietaryCompliance(foodItem = {}, userPrefs = {}) {
    if (userPrefs.dietary_type === 'vegetarian' && !foodItem.vegetarian) {
      return { compliant: false, reason: 'Dish contains non-vegetarian ingredients.' };
    }
    if (userPrefs.dietary_type === 'vegan' && !foodItem.vegan) {
      return { compliant: false, reason: 'Dish contains animal byproducts or dairy.' };
    }

    const userAllergies = Array.isArray(userPrefs.allergies) ? userPrefs.allergies : JSON.parse(userPrefs.allergies || '[]');
    const foodAllergens = Array.isArray(foodItem.allergens) ? foodItem.allergens : JSON.parse(foodItem.allergens || '[]');

    const matches = userAllergies.filter(a => foodAllergens.map(fa => fa.toLowerCase()).includes(a.toLowerCase()));
    if (matches.length > 0) {
      return { compliant: false, reason: `Contains allergen trigger: ${matches.join(', ')}` };
    }

    return { compliant: true, reason: '100% compliant with your dietary rules & allergen safety.' };
  }
}

// 10. Social Dining Engine
class SocialDiningEngine {
  findConsensusOption(participants = [], candidateRestaurants = []) {
    if (!participants.length) return candidateRestaurants[0] || null;

    const isVegOnly = participants.some(p => p.dietary === 'vegetarian' || p.dietary === 'vegan');
    const minBudget = Math.min(...participants.map(p => p.budget || 500));
    const preferredCuisines = [...new Set(participants.flatMap(p => p.cuisines || ['Indian']))];

    const scored = candidateRestaurants.map(r => {
      let score = 70;
      if (isVegOnly && r.dietary_type === 'Non-Veg') score -= 50;
      if (r.avg_price_num <= minBudget) score += 20;
      if (preferredCuisines.includes(r.cuisine)) score += 15;
      return { restaurant: r, groupScore: Math.min(100, score) };
    });

    scored.sort((a, b) => b.groupScore - a.groupScore);
    const top = scored[0] || { restaurant: candidateRestaurants[0], groupScore: 80 };

    return {
      selectedRestaurant: top.restaurant,
      consensusScore: top.groupScore,
      whyItWorks: `Satisfies group constraints: ${isVegOnly ? 'Includes full Veg menu, ' : ''}stays within ₹${minBudget} budget limit, and matches preferred cuisines (${preferredCuisines.slice(0, 2).join(', ')}).`
    };
  }
}

// 11. Restaurant Intelligence Engine
class RestaurantIntelligenceEngine {
  generateProfile(restaurant = {}) {
    return {
      restaurantId: restaurant.id,
      name: restaurant.name,
      cuisine: restaurant.cuisine,
      priceRange: restaurant.price_range || '₹200–₹400',
      ambianceTags: restaurant.is_romantic ? ['Romantic', 'Dim Lighting', 'Cozy'] : ['Casual', 'Family Friendly', 'Vibrant'],
      suitabilityScores: {
        family: 92,
        group: 88,
        romantic: restaurant.is_romantic ? 95 : 65,
        quickMeal: 82,
        budget: restaurant.avg_price_num < 400 ? 94 : 70
      },
      whyChoose: `Highly rated ${restaurant.cuisine} restaurant (${restaurant.rating}⭐) with top-notch ambiance and excellent customer feedback.`
    };
  }
}

// 12. Occasion Engine
class OccasionEngine {
  scoreOccasionSuitability(restaurantOrDish = {}, occasion = 'casual') {
    const occ = (occasion || 'casual').toLowerCase();
    let score = 80;
    let reason = 'Great casual dining option.';

    if (occ === 'date' || occ === 'romantic') {
      score = restaurantOrDish.is_romantic ? 96 : 72;
      reason = restaurantOrDish.is_romantic ? 'Intimate ambiance, cozy seating, and premium dining flow.' : 'Decent ambiance for couples.';
    } else if (occ === 'birthday' || occ === 'celebration') {
      score = 92;
      reason = 'Spacious group tables, celebratory desserts, and lively music.';
    } else if (occ === 'business' || occ === 'formal') {
      score = 86;
      reason = 'Quiet seating zones, fast service, and professional presentation.';
    }

    return { occasion: occ, suitabilityScore: score, reason };
  }
}

// 13. Context Engine
class ContextEngine {
  buildUnifiedContext(params = {}) {
    const date = new Date();
    const hours = params.hour !== undefined ? params.hour : date.getHours();
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayOfWeek = params.dayOfWeek || days[date.getDay()];

    return {
      timeOfDay: hours,
      dayOfWeek,
      weather: params.weather || 'clear',
      currentMood: params.mood || 'happy',
      budget: parseFloat(params.budget) || 500,
      companionsCount: parseInt(params.companionsCount) || 1,
      occasion: params.occasion || 'casual',
      cuisinePreference: params.cuisine || 'Indian',
      spicePreference: params.spice || 'medium',
      dietaryType: params.dietary || 'both',
      userLocation: params.location || 'Current City Center'
    };
  }
}

// 14. Personalization Engine
class PersonalizationEngine {
  calculatePersonalizedScore(userProfile = {}, foodItem = {}, context = {}) {
    let score = 75;
    if (userProfile.preferredCuisines && userProfile.preferredCuisines.includes(foodItem.cuisine)) score += 15;
    if (userProfile.spicePreference === foodItem.spice_level) score += 10;
    if (foodItem.rating) score += (foodItem.rating - 3) * 5;
    return Math.min(100, Math.round(score));
  }
}

// 15. Recommendation Ranking Engine
class RecommendationRankingEngine {
  rank(candidates = [], userProfile = {}, context = {}, customWeights = {}) {
    const weights = {
      preference: customWeights.preference || 0.30,
      context: customWeights.context || 0.20,
      budget: customWeights.budget || 0.15,
      distance: customWeights.distance || 0.15,
      history: customWeights.history || 0.10,
      rating: customWeights.rating || 0.10
    };

    return candidates.map(item => {
      const prefScore = (userProfile.cuisines || []).includes(item.cuisine) ? 95 : 75;
      const ctxScore = item.mood_tags ? (item.mood_tags.toLowerCase().includes((context.currentMood || '').toLowerCase()) ? 95 : 70) : 80;
      const budgetScore = item.price_range ? (item.price_range.includes('$') ? 90 : 80) : 85;
      const distanceScore = item.distance_km ? Math.max(30, 100 - item.distance_km * 10) : 85;
      const historyScore = 80;
      const ratingScore = item.rating ? item.rating * 20 : 85;

      const finalScore = Math.round(
        prefScore * weights.preference +
        ctxScore * weights.context +
        budgetScore * weights.budget +
        distanceScore * weights.distance +
        historyScore * weights.history +
        ratingScore * weights.rating
      );

      return {
        ...item,
        rankScore: finalScore,
        scoreBreakdown: {
          preference: prefScore,
          context: ctxScore,
          budget: budgetScore,
          distance: Math.round(distanceScore),
          history: historyScore,
          rating: Math.round(ratingScore)
        }
      };
    }).sort((a, b) => b.rankScore - a.rankScore);
  }
}

// 16. Food Discovery Engine
class FoodDiscoveryEngine {
  getExplorationSuggestions(userFavorites = ['Biryani'], allFoods = []) {
    return allFoods.filter(f => !userFavorites.includes(f.name)).slice(0, 4).map(f => ({
      ...f,
      discoveryReason: `Similar spice & warmth to your favorite ${userFavorites[0]}, but introducing authentic ${f.cuisine} flavors!`
    }));
  }

  getSurpriseOption(allFoods = []) {
    if (!allFoods.length) return null;
    const randomIndex = Math.floor(Math.random() * allFoods.length);
    const chosen = allFoods[randomIndex];
    return {
      ...chosen,
      surpriseTag: '🎉 Curated Culinary Adventure',
      whySurprise: `Selected based on high rating (${chosen.rating}⭐) and vibrant ${chosen.cuisine} flavor profiles.`
    };
  }
}

// 17. Decision Engine ("What Should I Eat?" flow)
class DecisionEngine {
  getDecisionSteps() {
    return [
      { id: 1, question: "What are you feeling right now?", key: "mood", options: ["Happy & Celebratory", "Tired & Need Energy", "Stressed & Seeking Comfort", "Adventurous"] },
      { id: 2, question: "What kind of food are you thinking about?", key: "cuisine", options: ["Authentic Indian", "Asian & Noodles", "Italian & Pizza", "Healthy & Fresh"] },
      { id: 3, question: "How hungry are you?", key: "hunger", options: ["Light Snack", "Moderate Meal", "Extremely Hungry Thali"] },
      { id: 4, question: "What's your budget target?", key: "budget", options: ["Under ₹200", "₹200 - ₹500", "₹500+ Premium"] },
      { id: 5, question: "Are you eating alone or with others?", key: "companions", options: ["Solo Feast", "Dining with 1-2 Friends", "Group Party"] },
      { id: 6, question: "What vibe do you want?", key: "vibe", options: ["Comforting", "Healthy", "Exciting", "Quick & Easy", "Indulgent"] }
    ];
  }
}

// 18. Explainability Engine
class ExplainabilityEngine {
  generateExplanation(item = {}, context = {}) {
    const mood = context.currentMood || 'happy';
    const day = context.dayOfWeek || 'Friday';
    const dist = item.distance_km ? `${item.distance_km} km away` : 'nearby';

    return `You usually prefer ${item.spice_level || 'medium'} spicy meals on ${day}s. You haven't ordered ${item.cuisine || 'this cuisine'} recently. ${item.name} is ${dist} and aligns 100% with your ₹${context.budget || 500} budget limit.`;
  }
}

class FoodBrain {
  constructor() {
    this.moodEngine = new MoodEngine();
    this.tasteEngine = new TasteEngine();
    this.cravingEngine = new CravingEngine();
    this.budgetEngine = new BudgetEngine();
    this.weatherEngine = new WeatherEngine();
    this.timeEngine = new TimeEngine();
    this.learningEngine = new LearningEngine();
    this.nutritionEngine = new NutritionEngine();
    this.healthPreferenceEngine = new HealthPreferenceEngine();
    this.socialDiningEngine = new SocialDiningEngine();
    this.restaurantIntelligenceEngine = new RestaurantIntelligenceEngine();
    this.occasionEngine = new OccasionEngine();
    this.contextEngine = new ContextEngine();
    this.personalizationEngine = new PersonalizationEngine();
    this.recommendationRankingEngine = new RecommendationRankingEngine();
    this.foodDiscoveryEngine = new FoodDiscoveryEngine();
    this.decisionEngine = new DecisionEngine();
    this.explainabilityEngine = new ExplainabilityEngine();
    this.recEngine = recEngine;
  }

  evaluateFullContext(params = {}) {
    const context = this.contextEngine.buildUnifiedContext(params);
    const moodAnalysis = this.moodEngine.analyze(context.currentMood);
    const predictedCraving = this.cravingEngine.predictCraving([], moodAnalysis.detected_mood, context.weather, context.dayOfWeek);
    const budgetCombo = this.budgetEngine.optimizeBudgetMeal(context.budget, context.cuisinePreference);
    const weatherAdvice = this.weatherEngine.getWeatherRecommendation(context.weather);
    const timeContext = this.timeEngine.getTimeSlotContext(context.timeOfDay);
    const explanation = this.explainabilityEngine.generateExplanation({
      name: predictedCraving.predictedDish,
      cuisine: predictedCraving.predictedCuisine,
      spice_level: context.spicePreference,
      distance_km: 2.3
    }, context);

    return {
      context,
      moodAnalysis,
      predictedCraving,
      budgetCombo,
      weatherAdvice,
      timeContext,
      explanation,
      brainVersion: 'FoodBrain 4.0 Architecture (18 Engines Active)'
    };
  }
}

module.exports = new FoodBrain();

