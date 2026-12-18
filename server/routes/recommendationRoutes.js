const express = require('express');
const router = express.Router();
const recommendationController = require('../controllers/recommendationController');
const { optionalAuthenticateToken, authenticateToken } = require('../middleware/authMiddleware');

router.post('/', optionalAuthenticateToken, recommendationController.getRecommendations);
router.post('/combo-optimizer', optionalAuthenticateToken, recommendationController.getSmartMealCombo);
router.post('/predict-craving', optionalAuthenticateToken, recommendationController.predictCraving);
router.post('/feedback-learning', optionalAuthenticateToken, recommendationController.submitAdaptiveFeedback);
router.get('/history', authenticateToken, recommendationController.getRecommendationHistory);

module.exports = router;
