const express = require('express');
const router = express.Router();
const personalityController = require('../controllers/personalityController');
const { optionalAuthenticateToken } = require('../middleware/authMiddleware');

router.get('/', optionalAuthenticateToken, personalityController.getPersonality);

module.exports = router;
