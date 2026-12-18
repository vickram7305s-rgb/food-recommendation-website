const express = require('express');
const router = express.Router();
const deliveryController = require('../controllers/deliveryController');

// Optional mock auth middleware fallback
const optionalAuth = (req, res, next) => {
  if (!req.user) {
    req.user = { id: 'driver-101', name: 'Speedy Rider', role: 'driver' };
  }
  next();
};

router.get('/profile', optionalAuth, deliveryController.getDeliveryProfile);
router.post('/status', optionalAuth, deliveryController.toggleStatus);
router.get('/requests', optionalAuth, deliveryController.getAvailableDeliveries);
router.post('/accept/:orderId', optionalAuth, deliveryController.acceptDelivery);
router.put('/order-status/:orderId', optionalAuth, deliveryController.updateDeliveryStatus);
router.post('/location', optionalAuth, deliveryController.updateLocation);

module.exports = router;
