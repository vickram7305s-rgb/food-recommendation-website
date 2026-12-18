const express = require('express');
const router = express.Router();
const chatbotController = require('../controllers/chatbotController');
const { optionalAuthenticateToken } = require('../middleware/authMiddleware');

router.post('/message', optionalAuthenticateToken, chatbotController.handleChatMessage);

module.exports = router;
