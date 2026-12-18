const express = require('express');
const router = express.Router();
const restaurantController = require('../controllers/restaurantController');

router.get('/', restaurantController.getAllRestaurants);
router.get('/:id', restaurantController.getRestaurantById);
router.get('/:id/smart-menu', restaurantController.getSmartMenu);
router.get('/:id/review-summary', restaurantController.getReviewSummary);
router.post('/:id/reviews', restaurantController.addReview);

module.exports = router;
