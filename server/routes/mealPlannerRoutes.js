const express = require('express');
const router = express.Router();
const mealPlannerController = require('../controllers/mealPlannerController');
const { authenticateToken, optionalAuthenticateToken } = require('../middleware/authMiddleware');

router.post('/generate', optionalAuthenticateToken, mealPlannerController.generateMealPlan);
router.get('/saved', authenticateToken, mealPlannerController.getSavedMealPlan);

module.exports = router;
