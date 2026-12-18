const express = require('express');
const router = express.Router();
const budgetController = require('../controllers/budgetController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.get('/', authenticateToken, budgetController.getBudget);
router.post('/', authenticateToken, budgetController.updateBudget);

module.exports = router;
