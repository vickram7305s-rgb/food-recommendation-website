const express = require('express');
const router = express.Router();
const zeroDecisionController = require('../controllers/zeroDecisionController');

router.get('/pick', zeroDecisionController.getZeroDecisionPick);
router.post('/action', zeroDecisionController.recordZeroDecisionAction);

module.exports = router;
