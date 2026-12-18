const express = require('express');
const router = express.Router();
const comparisonController = require('../controllers/comparisonController');

router.post('/compare', comparisonController.compareRestaurants);

module.exports = router;
