const express = require('express');
const router = express.Router();
const privacyController = require('../controllers/privacyController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.use(authenticateToken);
router.get('/export', privacyController.exportUserData);
router.delete('/mood-history', privacyController.wipeMoodHistory);
router.post('/reset-profile', privacyController.resetProfile);

module.exports = router;
