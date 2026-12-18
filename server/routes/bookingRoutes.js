const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');

router.get('/tables/restaurant/:id', bookingController.getRestaurantTables);
router.post('/', bookingController.createBooking);
router.get('/', bookingController.getUserBookings);
router.get('/:id', bookingController.getBookingById);
router.put('/:id/cancel', bookingController.cancelBooking);

module.exports = router;
