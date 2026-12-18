const test = require('node:test');
const assert = require('node:assert');
const db = require('../db/database');
const foodBrain = require('../services/foodBrain');
const foodBrain4Controller = require('../controllers/foodBrain4Controller');
const authController = require('../controllers/authController');

test('Journey A - User Authentication & Preferences Persistence', async () => {
  const testEmail = `testuser_${Date.now()}@example.com`;
  const reqReg = {
    body: {
      name: 'Tester AI4',
      email: testEmail,
      password: 'password123',
      role: 'user'
    }
  };

  let resRegData = null;
  const resReg = {
    status() { return this; },
    json(data) { resRegData = data; }
  };

  await authController.register(reqReg, resReg);
  assert.strictEqual(resRegData.success, true);
  assert.ok(resRegData.data.token);

  // Login
  const reqLogin = {
    body: {
      email: testEmail,
      password: 'password123'
    }
  };
  let resLoginData = null;
  const resLogin = {
    status() { return this; },
    json(data) { resLoginData = data; }
  };

  await authController.login(reqLogin, resLogin);
  assert.strictEqual(resLoginData.success, true);
  assert.strictEqual(resLoginData.data.user.email, testEmail);
});

test('Journey B - What Should I Eat? Decision Engine & Explainability', async () => {
  const reqSteps = {};
  let resStepsData = null;
  const resSteps = {
    status() { return this; },
    json(data) { resStepsData = data; }
  };

  await foodBrain4Controller.getDecisionFlow(reqSteps, resSteps);
  assert.strictEqual(resStepsData.success, true);
  assert.strictEqual(resStepsData.data.steps.length, 6);

  const reqEval = {
    body: {
      answers: {
        mood: 'Stressed & Seeking Comfort',
        cuisine: 'Authentic Indian',
        hunger: 'Moderate Meal',
        budget: 'Under ₹300',
        companions: 'Solo Feast',
        vibe: 'Comforting'
      }
    }
  };

  let resEvalData = null;
  const resEval = {
    status() { return this; },
    json(data) { resEvalData = data; }
  };

  await foodBrain4Controller.evaluateDecision(reqEval, resEval);
  assert.strictEqual(resEvalData.success, true);
  assert.ok(resEvalData.data.recommendedDish);
  assert.ok(resEvalData.data.whyRecommended.includes('answers'));
});

test('Journey C - Daily & Weekly Food Planning & Smart Grocery Aggregation', async () => {
  const reqDaily = { body: { budget: 600, cuisine: 'South Indian' } };
  let resDailyData = null;
  const resDaily = {
    status() { return this; },
    json(data) { resDailyData = data; }
  };

  await foodBrain4Controller.getDailyPlan(reqDaily, resDaily);
  assert.strictEqual(resDailyData.success, true);
  assert.ok(resDailyData.data.plan.breakfast);
  assert.ok(resDailyData.data.summary.totalCost <= 600);

  // Smart Grocery
  const reqGroc = {};
  let resGrocData = null;
  const resGroc = {
    status() { return this; },
    json(data) { resGrocData = data; }
  };

  await foodBrain4Controller.generateGrocery(reqGroc, resGroc);
  assert.strictEqual(resGrocData.success, true);
  assert.ok(resGrocData.data.groceryList.Vegetables);
  assert.ok(resGrocData.data.estimatedTotalCost > 0);
});

test('Journey D - Craving Center & Learning Engine Weight Adaptation', async () => {
  const reqCrav = { query: { mood: 'happy', weather: 'clear', day: 'Friday' } };
  let resCravData = null;
  const resCrav = {
    status() { return this; },
    json(data) { resCravData = data; }
  };

  await foodBrain4Controller.getCravingCenter(reqCrav, resCrav);
  assert.strictEqual(resCravData.success, true);
  assert.ok(resCravData.data.prediction.confidence >= 80);

  // Send Feedback
  const reqFb = { body: { predictionId: 'p-101', feedbackStatus: 'loved' } };
  let resFbData = null;
  const resFb = {
    status() { return this; },
    json(data) { resFbData = data; }
  };

  await foodBrain4Controller.recordCravingFeedback(reqFb, resFb);
  assert.strictEqual(resFbData.success, true);
  assert.strictEqual(resFbData.adaptedWeight, 1.25);
});

test('Journey E - AI Restaurant Intelligence & Comparison', async () => {
  const reqIntel = { params: { id: 'rest-1' } };
  let resIntelData = null;
  const resIntel = {
    status() { return this; },
    json(data) { resIntelData = data; }
  };

  await foodBrain4Controller.getRestaurantIntel(reqIntel, resIntel);
  assert.strictEqual(resIntelData.success, true);
  assert.ok(resIntelData.data.whyChoose);

  // Compare
  const reqComp = { body: { restaurantIds: [] } };
  let resCompData = null;
  const resComp = {
    status() { return this; },
    json(data) { resCompData = data; }
  };

  await foodBrain4Controller.compareRestaurants(reqComp, resComp);
  assert.strictEqual(resCompData.success, true);
  assert.ok(resCompData.data.tradeOffSummary);
});

test('Journey F - Food Scanner, Receipt OCR & Food Timeline', async () => {
  const reqScan = {};
  let resScanData = null;
  const resScan = {
    status() { return this; },
    json(data) { resScanData = data; }
  };

  await foodBrain4Controller.scanFoodPhoto(reqScan, resScan);
  assert.strictEqual(resScanData.success, true);
  assert.ok(resScanData.data.dishName);

  // Receipt OCR
  const reqRec = {};
  let resRecData = null;
  const resRec = {
    status() { return this; },
    json(data) { resRecData = data; }
  };

  await foodBrain4Controller.scanReceipt(reqRec, resRec);
  assert.strictEqual(resRecData.success, true);
  assert.ok(resRecData.data.totalAmount > 0);

  // Timeline
  const reqTime = {};
  let resTimeData = null;
  const resTime = {
    status() { return this; },
    json(data) { resTimeData = data; }
  };

  await foodBrain4Controller.getFoodTimeline(reqTime, resTime);
  assert.strictEqual(resTimeData.success, true);
});

test('Journey G - Leftover Pantry AI & Interactive Cook Mode', async () => {
  const reqLeft = { body: { ingredients: ['rice', 'eggs', 'onions'] } };
  let resLeftData = null;
  const resLeft = {
    status() { return this; },
    json(data) { resLeftData = data; }
  };

  await foodBrain4Controller.analyzeLeftovers(reqLeft, resLeft);
  assert.strictEqual(resLeftData.success, true);
  assert.ok(resLeftData.data.recipes.length > 0);

  // Cook mode
  const reqCook = { body: { recipeName: 'Quick Egg Fried Rice' } };
  let resCookData = null;
  const resCook = {
    status() { return this; },
    json(data) { resCookData = data; }
  };

  await foodBrain4Controller.getCookModeSteps(reqCook, resCook);
  assert.strictEqual(resCookData.success, true);
  assert.ok(resCookData.data.steps.length > 0);
});

test('Journey H - Global AI Command Center Natural Language Orchestrator', async () => {
  const reqCmd = { body: { prompt: "I have ₹700 and I am going out with two friends tonight. One is vegetarian. Find somewhere nearby." } };
  let resCmdData = null;
  const resCmd = {
    status() { return this; },
    json(data) { resCmdData = data; }
  };

  await foodBrain4Controller.processCommandCenter(reqCmd, resCmd);
  assert.strictEqual(resCmdData.success, true);
  assert.strictEqual(resCmdData.data.workflow, 'Group Dining & Budget Comparison');
  assert.ok(resCmdData.data.summary.includes('700'));
});
