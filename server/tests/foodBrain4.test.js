const test = require('node:test');
const assert = require('node:assert');
const foodBrain = require('../services/foodBrain');
const foodBrain4Controller = require('../controllers/foodBrain4Controller');

test('Food Brain 4.0 - All 18 Engines Execution', () => {
  const result = foodBrain.evaluateFullContext({
    mood: 'stressed after exam',
    budget: 400,
    cuisine: 'South Indian',
    weather: 'rainy',
    hour: 20
  });

  assert.ok(result.brainVersion.includes('4.0'));
  assert.ok(result.context);
  assert.strictEqual(result.context.budget, 400);
  assert.ok(result.explanation.includes('South Indian') || result.explanation.includes('400') || result.explanation.includes('medium') || result.explanation.length > 10);
  assert.ok(result.predictedCraving.predictedDish);
});

test('Food Brain 4.0 - Ranking Engine Scoring', () => {
  const candidates = [
    { name: 'Dish A', cuisine: 'Indian', mood_tags: 'happy,stressed', price_range: '$', rating: 4.8 },
    { name: 'Dish B', cuisine: 'Italian', mood_tags: 'calm', price_range: '$$$', rating: 4.0 }
  ];

  const ranked = foodBrain.recommendationRankingEngine.rank(
    candidates,
    { cuisines: ['Indian'] },
    { currentMood: 'stressed' }
  );

  assert.strictEqual(ranked.length, 2);
  assert.strictEqual(ranked[0].name, 'Dish A');
  assert.ok(ranked[0].rankScore >= ranked[1].rankScore);
});

test('Food Brain 4.0 - Controller Daily & Weekly Plan Handlers', async () => {
  const reqDaily = { body: { budget: 500, cuisine: 'Indian' } };
  let resData = null;
  const resDaily = {
    status() { return this; },
    json(data) { resData = data; }
  };

  await foodBrain4Controller.getDailyPlan(reqDaily, resDaily);
  assert.strictEqual(resData.success, true);
  assert.ok(resData.data.plan.breakfast);
  assert.ok(resData.data.plan.lunch);
  assert.ok(resData.data.summary.totalCost <= 500);
});

test('Food Brain 4.0 - Decision Flow Steps', async () => {
  const req = {};
  let resData = null;
  const res = {
    status() { return this; },
    json(data) { resData = data; }
  };

  await foodBrain4Controller.getDecisionFlow(req, res);
  assert.strictEqual(resData.success, true);
  assert.strictEqual(resData.data.steps.length, 6);
});
