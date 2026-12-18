const express = require('express');
const router = express.Router();
const controller = require('../controllers/foodBrain4Controller');
const { optionalAuthenticateToken } = require('../middleware/authMiddleware');

router.use(optionalAuthenticateToken);

// 2. Daily Food Planner
router.get('/food-brain/daily-plan', controller.getDailyPlan);
router.post('/food-brain/daily-plan', controller.getDailyPlan);

// 3. Weekly Food Planner
router.get('/food-brain/weekly-plan', controller.getWeeklyPlan);
router.post('/food-brain/weekly-plan', controller.getWeeklyPlan);

// 4. Craving Center
router.get('/food-brain/craving-center', controller.getCravingCenter);
router.post('/food-brain/craving-feedback', controller.recordCravingFeedback);

// 5. "What Should I Eat?" Decision Engine
router.get('/food-brain/decision-flow', controller.getDecisionFlow);
router.post('/food-brain/decision-evaluate', controller.evaluateDecision);

// 6. AI Food Companion
router.post('/food-brain/companion', controller.getCompanionResponse);

// 7. AI Restaurant Intelligence & Comparison
router.get('/food-brain/restaurant-intel/:id', controller.getRestaurantIntel);
router.post('/food-brain/compare-restaurants', controller.compareRestaurants);

// 8. Menu AI & Scanning
router.post('/food-brain/menu-ai', controller.analyzeMenu);
router.post('/food-brain/food-scanner', controller.scanFoodPhoto);
router.post('/food-brain/receipt-scanner', controller.scanReceipt);

// 9. Timeline & Memory 2.0 & Profile
router.get('/food-brain/timeline', controller.getFoodTimeline);
router.get('/food-brain/memories', controller.getFoodMemories);
router.post('/food-brain/memories', controller.addFoodMemory);
router.delete('/food-brain/memories/:id', controller.deleteFoodMemory);
router.get('/food-brain/food-profile', controller.getFoodProfile);

// 10. Discovery & Surprise Me
router.get('/food-brain/discover', controller.discoverFoods);
router.post('/food-brain/occasion-planner', controller.planOccasion);
router.post('/food-brain/food-trip', controller.planFoodTrip);

// 11. Cooking & Grocery & Leftover AI
router.post('/food-brain/smart-grocery', controller.generateGrocery);
router.post('/food-brain/leftover-ai', controller.analyzeLeftovers);
router.post('/food-brain/cook-mode', controller.getCookModeSteps);

// 12. Budget, Analytics & Achievements
router.get('/food-brain/budget', controller.getBudgetAnalytics);
router.get('/food-brain/analytics', controller.getAnalyticsDashboard);
router.get('/food-brain/achievements', controller.getAchievements);

// 13. Real-Time Dining & Command Center
router.get('/food-brain/dining-mode', controller.getDiningModeState);
router.post('/food-brain/command-center', controller.processCommandCenter);

// 14. Admin AI Observability & Feature Flags
router.get('/admin/ai', controller.getAdminAILogs);
router.get('/feature-flags', controller.getFeatureFlags);
router.post('/feature-flags', controller.updateFeatureFlag);

module.exports = router;
