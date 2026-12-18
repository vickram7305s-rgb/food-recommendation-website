const express = require('express');
const router = express.Router();
const emergencyFoodController = require('../controllers/emergencyFoodController');

router.get('/fast-food', emergencyFoodController.getEmergencyFoodOptions);

module.exports = router;
