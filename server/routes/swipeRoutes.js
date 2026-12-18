const express = require('express');
const router = express.Router();
const swipeController = require('../controllers/swipeController');

router.get('/cards', swipeController.getSwipeCards);
router.post('/action', swipeController.recordSwipeAction);

module.exports = router;
