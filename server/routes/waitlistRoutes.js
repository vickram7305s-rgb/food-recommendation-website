const express = require('express');
const router = express.Router();
const waitlistController = require('../controllers/waitlistController');

router.get('/restaurant/:id', waitlistController.getRestaurantWaitlist);
router.post('/join', waitlistController.joinWaitlist);

module.exports = router;
