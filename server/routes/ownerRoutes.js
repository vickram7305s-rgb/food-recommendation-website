const express = require('express');
const router = express.Router();
const ownerController = require('../controllers/ownerController');

router.get('/dashboard', ownerController.getOwnerDashboard);
router.post('/tables', ownerController.addTable);
router.put('/tables/:id/status', ownerController.updateTableStatus);
router.put('/tables/:id/charge', ownerController.updateTableCharge);
router.delete('/tables/:id', ownerController.deleteTable);
router.put('/bookings/:id/status', ownerController.updateBookingStatus);

module.exports = router;
