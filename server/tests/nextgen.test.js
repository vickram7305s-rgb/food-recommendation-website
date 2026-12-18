const test = require('node:test');
const assert = require('node:assert/strict');
const aiService = require('../services/aiService');

test('AI Service - Conversational Mood Discovery', async () => {
  const discovery = await aiService.discoverMood(
    [{ role: 'user', text: 'I am completely exhausted and sleepy after college' }],
    'I just want something comforting and hot'
  );

  assert.ok(discovery.inferredMood === 'tired' || discovery.inferredMood === 'stressed');
  assert.ok(discovery.nextQuestion.length > 0);
  assert.ok(Array.isArray(discovery.quickOptions));
  assert.ok(discovery.disclaimer.includes('not intended for psychological or medical diagnosis'));
});

test('AI Service - Smart Restaurant Menu Analyzer', () => {
  const dummyMenu = [
    { id: '1', name: 'Hot Schezwan Noodles', price: 180, spice_level: 'spicy', calories: 420, mood_tags: ['tired', 'stressed'] },
    { id: '2', name: 'Steamed Idli', price: 90, spice_level: 'mild', calories: 210, mood_tags: ['relaxed'] },
    { id: '3', name: 'Special Chicken Biryani Thali', price: 350, spice_level: 'medium', calories: 850, mood_tags: ['happy', 'hungry'] }
  ];

  const smartMenu = aiService.analyzeRestaurantMenu(dummyMenu, 'tired', 'casual');

  assert.ok(Array.isArray(smartMenu.bestForMood));
  assert.ok(Array.isArray(smartMenu.bestValue));
  assert.ok(Array.isArray(smartMenu.spicyChoices));
  assert.ok(smartMenu.bestForMood[0].why.length > 0);
});

test('AI Service - Smart Food Swap Engine', () => {
  const spicyDish = {
    id: '101',
    name: 'Fiery Chili Chicken',
    price: 320,
    calories: 720,
    spice_level: 'spicy'
  };

  const swap = aiService.getSmartFoodSwap(spicyDish);
  assert.ok(Array.isArray(swap.swaps));
  assert.ok(swap.swaps.length > 0);
  assert.ok(swap.disclaimer.includes('verify ingredients directly with the restaurant'));
});

test('AI Service - Smart Budget Optimizer & Meal Combo', () => {
  const combo = aiService.generateSmartMealCombo(500, 'Indian', 'veg');
  assert.equal(combo.targetBudget, 500);
  assert.ok(combo.totalPrice <= 500);
  assert.ok(combo.starter.name.length > 0);
  assert.ok(combo.main.name.length > 0);
  assert.ok(combo.why.includes('500 budget'));
});

test('FoodBrain 3.0 - Full Context Evaluation & Craving Engine', () => {
  const foodBrain = require('../services/foodBrain');
  const fullCtx = foodBrain.evaluateFullContext({
    inputMood: 'stressed after work',
    budget: 450,
    cuisine: 'Chinese',
    weather: 'rainy',
    hour: 19
  });

  assert.ok(fullCtx.brainVersion.includes('FoodBrain'));
  assert.ok(fullCtx.predictedCraving.confidence >= 80);
  assert.equal(fullCtx.timeContext.period, 'Evening');
  assert.equal(fullCtx.weatherAdvice.tag, 'Rainy');
  assert.ok(fullCtx.budgetCombo.totalPrice <= 450);
});
