const express = require('express');
const router = express.Router();
const socialFeedController = require('../controllers/socialFeedController');

router.get('/posts', socialFeedController.getSocialPosts);
router.post('/posts', socialFeedController.createPost);
router.get('/challenges', socialFeedController.getChallenges);

module.exports = router;
