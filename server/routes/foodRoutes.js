const express = require('express');
const router = express.Router();
const foodController = require('../controllers/foodController');
const { optionalAuthenticateToken, authenticateToken } = require('../middleware/authMiddleware');

router.get('/', foodController.getFoods);
router.post('/combo-builder', foodController.buildComboMeal);
router.get('/saved/all', authenticateToken, foodController.getSavedFoods);
router.get('/:id', optionalAuthenticateToken, foodController.getFoodById);
router.post('/:id/save', authenticateToken, foodController.toggleSaveFood);

module.exports = router;
