const express = require('express');
const router = express.Router();
const visionController = require('../controllers/visionController');

router.post('/classify', visionController.classifyImage);

module.exports = router;
