const express = require('express');
const router = express.Router();
const pantryController = require('../controllers/pantryController');
const { authenticateToken, optionalAuthenticateToken } = require('../middleware/authMiddleware');

router.get('/items', authenticateToken, pantryController.getPantryItems);
router.post('/items', authenticateToken, pantryController.addPantryItem);
router.delete('/items/:id', authenticateToken, pantryController.deletePantryItem);

router.post('/match', optionalAuthenticateToken, pantryController.matchPantryRecipes);
router.post('/leftovers', optionalAuthenticateToken, pantryController.transformLeftovers);

module.exports = router;
