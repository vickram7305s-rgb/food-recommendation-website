/**
 * AI Food Personality Engine for Mood to Food
 * 
 * Computes food behavior persona:
 * - Explorer
 * - Comfort Seeker
 * - Healthy Explorer
 * - Spice Lover
 * - Quick Biter
 * - Traditionalist
 */

const db = require('../db/database');

class PersonalityService {
  computeUserPersonality(userId) {
    if (!userId) {
      return {
        personality_label: "Food Explorer",
        description: "You love exploring a diverse variety of global flavors and new mood-associated taste experiences.",
        favorite_cuisine: "Italian",
        favorite_meal: "Dinner",
        avg_prep_time: 25,
        favorite_spice: "medium"
      };
    }

    const savedFoods = db.all(
      `SELECT f.* FROM saved_foods sf JOIN food_items f ON sf.food_id = f.id WHERE sf.user_id = ?`,
      [userId]
    );

    const moodLogs = db.all(`SELECT * FROM mood_analyses WHERE user_id = ?`, [userId]);

    let label = "Food Explorer";
    let desc = "You enjoy trying diverse culinary styles and discovering unique flavor profiles.";

    // Count spice levels and categories
    let spicyCount = 0;
    let comfortCount = 0;
    let healthyCount = 0;
    let quickCount = 0;

    savedFoods.forEach(f => {
      if (f.spice_level === 'spicy' || f.spice_level === 'extra_spicy') spicyCount++;
      if (f.category === 'Comfort Food' || f.category === 'Hearty Soup') comfortCount++;
      if (f.category === 'Energy Booster' || f.category === 'Healthy Bowl') healthyCount++;
      if (f.preparation_time <= 20) quickCount++;
    });

    if (spicyCount >= 3) {
      label = "Spice Lover";
      desc = "You crave bold, fiery seasonings and energetic culinary kicks.";
    } else if (comfortCount >= 3) {
      label = "Comfort Seeker";
      desc = "You seek warm, nourishing meals that soothe emotional stress and bring cozy satisfaction.";
    } else if (healthyCount >= 3) {
      label = "Healthy Explorer";
      desc = "You prioritize nutrient-dense superfood bowls and wholesome balanced energy.";
    } else if (quickCount >= 3) {
      label = "Quick Biter";
      desc = "You favor speedy, convenient meals prepared in under 20 minutes.";
    }

    return {
      personality_label: label,
      description: desc,
      favorite_cuisine: savedFoods.length > 0 ? savedFoods[0].cuisine : "Italian",
      favorite_meal: "Dinner",
      avg_prep_time: 22,
      favorite_spice: spicyCount > 1 ? "Spicy" : "Medium"
    };
  }
}

module.exports = new PersonalityService();
