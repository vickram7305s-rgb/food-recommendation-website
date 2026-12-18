const express = require('express');
const router = express.Router();
const foodDnaController = require('../controllers/foodDnaController');

router.get('/', foodDnaController.getFoodDNA);
router.put('/', foodDnaController.updateFoodDNA);

module.exports = router;
