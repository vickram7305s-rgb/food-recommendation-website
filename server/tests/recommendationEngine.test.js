const test = require('node:test');
const assert = require('node:assert/strict');
const recommendationEngine = require('../services/recommendationEngine');

const mockFoods = [
  {
    id: '1',
    name: 'Veggie Soup',
    category: 'Comfort Food',
    cuisine: 'Indian',
    meal_type: 'Dinner',
    mood_tags: ['stressed', 'tired'],
    ingredients: ['Tomatoes', 'Lentils'],
    preparation_time: 20,
    calories: 250,
    vegetarian: true,
    vegan: true,
    spice_level: 'mild',
    allergens: [],
    rating: 4.8
  },
  {
    id: '2',
    name: 'Beef Burger',
    category: 'Comfort Food',
    cuisine: 'American',
    meal_type: 'Dinner',
    mood_tags: ['stressed'],
    ingredients: ['Beef', 'Cheese', 'Gluten Bun'],
    preparation_time: 25,
    calories: 750,
    vegetarian: false,
    vegan: false,
    spice_level: 'none',
    allergens: ['dairy', 'gluten'],
    rating: 4.5
  }
];

test('Recommendation Engine - Excludes Non-Vegetarian Food when User is Vegetarian', () => {
  const moodAnalysis = { detected_mood: 'stressed', confidence_score: 85 };
  const preferences = { dietary_type: 'vegetarian' };

  const results = recommendationEngine.recommend(mockFoods, moodAnalysis, preferences);
  assert.equal(results.length, 1);
  assert.equal(results[0].food.name, 'Veggie Soup');
});

test('Recommendation Engine - Excludes Allergen Matches', () => {
  const moodAnalysis = { detected_mood: 'stressed', confidence_score: 85 };
  const preferences = { avoid_ingredients: ['dairy'] };

  const results = recommendationEngine.recommend(mockFoods, moodAnalysis, preferences);
  assert.equal(results.length, 1);
  assert.equal(results[0].food.name, 'Veggie Soup');
});
