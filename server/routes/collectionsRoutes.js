const express = require('express');
const router = express.Router();
const collectionsController = require('../controllers/collectionsController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.use(authenticateToken);
router.get('/', collectionsController.getCollections);
router.post('/', collectionsController.createCollection);

module.exports = router;
