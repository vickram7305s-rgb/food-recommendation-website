const express = require('express');
const router = express.Router();
const moodController = require('../controllers/moodController');
const { optionalAuthenticateToken, authenticateToken } = require('../middleware/authMiddleware');

router.post('/analyze', optionalAuthenticateToken, moodController.analyzeMood);
router.post('/conversational-discovery', optionalAuthenticateToken, moodController.discoverMood);
router.get('/history', authenticateToken, moodController.getMoodHistory);

module.exports = router;
