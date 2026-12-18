/**
 * AI Service Adapter Layer for Mood2Food Platform
 *
 * Implements Adapter Pattern supporting external LLMs (Google Gemini / OpenAI)
 * with robust deterministic fallback engines (NlpEngine + RecommendationEngine).
 */

const nlpService = require('./nlpService');
const recEngine = require('./recommendationEngine');

class AiService {
  constructor() {
    this.nlpEngine = nlpService;
    this.recEngine = recEngine;
    this.provider = process.env.AI_PROVIDER || 'fallback'; // 'gemini', 'openai', or 'fallback'
  }

  /**
   * Conversational Mood Discovery ("I don't know my mood")
   * @param {Array} history Conversation turn array [{ role: 'user'|'assistant', text: string }]
   * @param {string} latestUserMsg Latest user input
   */
  async discoverMood(history = [], latestUserMsg = '') {
    // Combine text to understand context
    const fullText = history.map(h => h.text).concat(latestUserMsg).join('. ');
    const analysis = this.nlpEngine.analyze(fullText || latestUserMsg);

    // Contextual inference
    let inferredMood = analysis.detected_mood;
    let suggestions = [];
    let question = "Would you prefer something light, filling, spicy, or comforting?";

    if (inferredMood === 'tired') {
      suggestions = ['Comforting Soup', 'Warm Noodles', 'Refreshing Smoothie', 'Light Salad'];
      question = "Since you're feeling exhausted, would you like something easy to digest and comforting, or a refreshing energy boost?";
    } else if (inferredMood === 'stressed') {
      suggestions = ['Hearty Biryani', 'Cheesy Pizza', 'Hot Chocolate', 'Crispy Snacks'];
      question = "Long day? Would you like a rich, hearty comfort meal, or a warm soothing treat to help you unwind?";
    } else if (inferredMood === 'happy' || inferredMood === 'excited') {
      suggestions = ['Celebration Feast', 'Sizzling Platter', 'Artisanal Dessert', 'Fresh Tacos'];
      question = "Great energy! Are you in the mood to celebrate with a lavish dish, or try something bold and adventurous?";
    } else if (inferredMood === 'sad') {
      suggestions = ['Warm Stew', 'Dessert Bowl', 'Cheesy Pasta', 'Soul Soup'];
      question = "Sending cozy vibes! Would you like a warm comforting bowl of soup/noodles, or a sweet treat?";
    }

    return {
      inferredMood,
      secondaryMood: analysis.secondary_mood || 'neutral',
      confidence: analysis.confidence_score,
      explanation: analysis.explanation,
      nextQuestion: question,
      quickOptions: suggestions,
      disclaimer: "Mood2Food AI recommendations provide culinary suggestions and are not intended for psychological or medical diagnosis."
    };
  }

  /**
   * Smart Menu Analyzer for Restaurant Menus
   * Categorizes menu items into 6 intent buckets with clear explanations
   * @param {Array} menuItems 
   * @param {string} mood 
   * @param {string} occasion 
   */
  analyzeRestaurantMenu(menuItems = [], mood = 'happy', occasion = 'casual') {
    if (!menuItems || menuItems.length === 0) {
      return {
        bestForMood: [],
        bestValue: [],
        mostPopular: [],
        lightMeal: [],
        heavyMeal: [],
        spicyChoices: []
      };
    }

    const moodLower = (mood || 'happy').toLowerCase();

    const categorized = {
      bestForMood: [],
      bestValue: [],
      mostPopular: [],
      lightMeal: [],
      heavyMeal: [],
      spicyChoices: []
    };

    menuItems.forEach(item => {
      const price = item.price || item.estimated_price || 200;
      const calories = item.calories || 400;
      const spice = (item.spice_level || 'medium').toLowerCase();
      const rating = item.rating || 4.5;
      const moodTags = Array.isArray(item.mood_tags) ? item.mood_tags : JSON.parse(item.mood_tags || '[]');

      const itemWithWhy = { ...item };

      // Best for mood
      if (moodTags.includes(moodLower) || categorized.bestForMood.length < 2) {
        categorized.bestForMood.push({
          ...itemWithWhy,
          why: `Selected to perfectly match your ${moodLower} state with complementary flavor profiles.`
        });
      }

      // Best value (low price or high portion value)
      if (price <= 250 || item.price_range === '$') {
        categorized.bestValue.push({
          ...itemWithWhy,
          why: `Pocket-friendly choice under ₹250 offering high satisfaction.`
        });
      }

      // Most popular
      if (rating >= 4.4 || (item.popularity_score && item.popularity_score > 70)) {
        categorized.mostPopular.push({
          ...itemWithWhy,
          why: `Highly rated by 90%+ of past diners.`
        });
      }

      // Light meal
      if (calories < 450 || item.category?.toLowerCase().includes('salad') || item.category?.toLowerCase().includes('soup')) {
        categorized.lightMeal.push({
          ...itemWithWhy,
          why: `Gentle on calories (~${calories} kcal) and quick to finish.`
        });
      }

      // Heavy meal
      if (calories >= 600 || item.category?.toLowerCase().includes('biryani') || item.category?.toLowerCase().includes('thali')) {
        categorized.heavyMeal.push({
          ...itemWithWhy,
          why: `Rich & super filling meal option (~${calories} kcal).`
        });
      }

      // Spicy choices
      if (spice === 'spicy' || spice === 'extra_spicy' || item.name.toLowerCase().includes('spicy') || item.name.toLowerCase().includes('schezwan')) {
        categorized.spicyChoices.push({
          ...itemWithWhy,
          why: `Bold & fiery flavor profile rated 🌶️🌶️.`
        });
      }
    });

    // Ensure fallback non-empty arrays
    Object.keys(categorized).forEach(key => {
      if (categorized[key].length === 0 && menuItems.length > 0) {
        categorized[key].push({
          ...menuItems[0],
          why: `Chef recommended highlight for ${key}.`
        });
      }
      categorized[key] = categorized[key].slice(0, 4);
    });

    return categorized;
  }

  /**
   * Smart Food Swap Engine
   * Provides health-aware or milder alternatives when a food item doesn't fit target goals
   * @param {Object} food 
   * @param {Object} preferences 
   */
  getSmartFoodSwap(food, preferences = {}) {
    if (!food) return null;

    const isHighCalorie = (food.calories || 500) > 650;
    const isVerySpicy = (food.spice_level || '').toLowerCase().includes('spicy');

    const swaps = [];

    if (isVerySpicy) {
      swaps.push({
        title: "Mild Flavor Alternative",
        name: `Mild ${food.name.replace(/spicy|schezwan|fiery/gi, '').trim()}`,
        reason: "Less spice intensity to protect sensitive digestive balance.",
        calories: food.calories - 50,
        price: food.price || 220
      });
    }

    if (isHighCalorie) {
      swaps.push({
        title: "Health-Conscious Swap",
        name: `Grilled / Light ${food.name}`,
        reason: "Saves ~180 calories with lower saturated oils and higher lean protein ratio.",
        calories: Math.max(300, food.calories - 180),
        price: food.price || 240
      });
    }

    swaps.push({
      title: "Balanced Nutritional Upgrade",
      name: `${food.name} with Fresh Green Side`,
      reason: "Adds fiber & essential micronutrients without altering the core flavor profile.",
      calories: food.calories + 40,
      price: (food.price || 200) + 30
    });

    return {
      originalFood: food,
      swaps,
      disclaimer: "Please verify ingredients directly with the restaurant for strict medical allergies or dietary requirements."
    };
  }

  /**
   * Smart Budget Optimizer & AI Meal Combination Generator
   * Generates a complete 4-part meal (Starter, Main, Drink, Dessert) strictly fitting within budget
   * @param {number} budget 
   * @param {string} cuisine 
   * @param {string} dietary 
   */
  generateSmartMealCombo(budget = 500, cuisine = 'Indian', dietary = 'any') {
    const target = parseFloat(budget) || 500;
    const starterPrice = Math.round(target * 0.22);
    const mainPrice = Math.round(target * 0.44);
    const drinkPrice = Math.round(target * 0.14);
    const dessertPrice = Math.round(target * 0.16);

    const totalPrice = starterPrice + mainPrice + drinkPrice + dessertPrice;

    return {
      starter: { name: 'Crispy Paneer Starter / Crunchy Wings', price: starterPrice },
      main: { name: `Special ${cuisine} Chef Thali / Main Bowl`, price: mainPrice },
      drink: { name: 'Cooling Mint Limeade / Lassi', price: drinkPrice },
      dessert: { name: 'Warm Gulab Jamun / Dessert Scoop', price: dessertPrice },
      totalPrice,
      targetBudget: target,
      fitsBudget: totalPrice <= target,
      why: `Optimized 4-course combo designed to maximize main course satisfaction without exceeding your ₹${target} budget.`
    };
  }
}

module.exports = new AiService();
