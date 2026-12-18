const express = require('express');
const router = express.Router();
const loyaltyController = require('../controllers/loyaltyController');

router.get('/quests', loyaltyController.getQuests);
router.post('/spin-wheel', loyaltyController.spinWheel);

module.exports = router;
