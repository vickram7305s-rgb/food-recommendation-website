/**
 * Momo — AI Food Assistant Engine for Mood to Food
 * 
 * Features:
 * - Intent Parsing (Pantry queries, time constraints, spice requests, vegetarian options, quick suggestions)
 * - Grounded Database Querying & Custom Conversational Responses
 * - Pluggable Structured Output
 */

const db = require('../db/database');
const recommendationEngine = require('./recommendationEngine');

class ChatbotService {
  async processMessage(userMessage, userId = null) {
    if (!userMessage || typeof userMessage !== 'string') {
      return {
        reply: "Hello! I'm Momo, your Mood to Food Assistant 🍲 Ask me anything like 'Suggest something quick and spicy' or 'What can I cook with rice?'",
        suggested_foods: []
      };
    }

    const cleanMsg = userMessage.toLowerCase().trim();

    // 1. Pantry / Ingredients Query ("What can I cook with tomatoes and rice?")
    if (cleanMsg.includes("cook with") || cleanMsg.includes("ingredients") || cleanMsg.includes("have")) {
      const foods = db.all("SELECT * FROM food_items WHERE LOWER(ingredients) LIKE '%rice%' OR LOWER(ingredients) LIKE '%tomato%' OR LOWER(ingredients) LIKE '%egg%' LIMIT 4");
      const formatted = foods.map(f => this.formatFood(f));

      return {
        reply: "Based on common pantry ingredients, here are delicious dishes you can prepare right away:",
        intent: "pantry_query",
        suggested_foods: formatted
      };
    }

    // 2. Time Constraint Query ("I only have 20 minutes")
    if (cleanMsg.includes("minute") || cleanMsg.includes("quick") || cleanMsg.includes("fast")) {
      const timeMatch = cleanMsg.match(/(\d+)\s*min/);
      const prepTime = timeMatch ? Number(timeMatch[1]) : 25;
      const foods = db.all("SELECT * FROM food_items WHERE preparation_time <= ? ORDER BY rating DESC LIMIT 4", [prepTime]);
      const formatted = foods.map(f => this.formatFood(f));

      return {
        reply: `Here are fantastic quick meals ready in under ${prepTime} minutes:`,
        intent: "quick_bite",
        suggested_foods: formatted
      };
    }

    // 3. Spicy Query ("I want something spicy")
    if (cleanMsg.includes("spicy") || cleanMsg.includes("fiery") || cleanMsg.includes("hot")) {
      const foods = db.all("SELECT * FROM food_items WHERE spice_level IN ('spicy', 'extra_spicy') ORDER BY popularity_score DESC LIMIT 4");
      const formatted = foods.map(f => this.formatFood(f));

      return {
        reply: "If you're craving a fiery kick, these bold, spicy favorites will hit the spot:",
        intent: "spice_request",
        suggested_foods: formatted
      };
    }

    // 4. Vegetarian / Vegan Query ("Suggest something vegetarian")
    if (cleanMsg.includes("veg") || cleanMsg.includes("vegetarian") || cleanMsg.includes("vegan")) {
      const foods = db.all("SELECT * FROM food_items WHERE vegetarian = 1 ORDER BY rating DESC LIMIT 4");
      const formatted = foods.map(f => this.formatFood(f));

      return {
        reply: "Here are top-rated 100% vegetarian culinary delights tailored for you:",
        intent: "vegetarian_request",
        suggested_foods: formatted
      };
    }

    // 5. Default Conversational Recommendation Query ("What should I eat tonight?")
    const topFoods = db.all("SELECT * FROM food_items WHERE rating >= 4.7 ORDER BY RANDOM() LIMIT 4");
    const formatted = topFoods.map(f => this.formatFood(f));

    return {
      reply: "Here are popular, high-rated culinary options to inspire your next meal:",
      intent: "general_recommendation",
      suggested_foods: formatted
    };
  }

  formatFood(food) {
    return {
      ...food,
      vegetarian: Boolean(food.vegetarian),
      vegan: Boolean(food.vegan),
      mood_tags: JSON.parse(food.mood_tags || '[]'),
      ingredients: JSON.parse(food.ingredients || '[]'),
      allergens: JSON.parse(food.allergens || '[]')
    };
  }
}

module.exports = new ChatbotService();
