const test = require('node:test');
const assert = require('node:assert');
const db = require('../db/database');
const bookingController = require('../controllers/bookingController');

test('Booking System - Prevents Double Booking for same table date and time', () => {
  const restaurant = db.get('SELECT id FROM restaurants LIMIT 1');
  const table = db.get('SELECT id FROM restaurant_tables WHERE restaurant_id = ? LIMIT 1', [restaurant.id]);

  const testDate = '2026-09-25';
  const testTime = '07:30 PM';

  // Clean test records
  db.run(`DELETE FROM bookings WHERE booking_date = ?`, [testDate]);

  const req1 = {
    body: {
      userName: 'Alice Test',
      userEmail: 'alice@example.com',
      userPhone: '+91 99999 11111',
      restaurantId: restaurant.id,
      tableId: table.id,
      bookingDate: testDate,
      bookingTime: testTime,
      endTime: '08:30 PM',
      guests: 2
    }
  };

  let res1Status = null;
  let res1Body = null;

  const res1 = {
    status(code) {
      res1Status = code;
      return this;
    },
    json(data) {
      res1Body = data;
      return this;
    }
  };

  bookingController.createBooking(req1, res1);
  assert.strictEqual(res1Status, 201);
  assert.strictEqual(res1Body.success, true);

  // Attempt overlapping slot booking (08:00 PM - 09:00 PM overlaps with 07:30 PM - 08:30 PM)
  let res2Status = null;
  let res2Body = null;

  const req2 = {
    body: {
      userName: 'Bob Test',
      userEmail: 'bob@example.com',
      userPhone: '+91 99999 22222',
      restaurantId: restaurant.id,
      tableId: table.id,
      bookingDate: testDate,
      bookingTime: '08:00 PM',
      endTime: '09:00 PM',
      guests: 2
    }
  };

  const res2 = {
    status(code) {
      res2Status = code;
      return this;
    },
    json(data) {
      res2Body = data;
      return this;
    }
  };

  bookingController.createBooking(req2, res2);
  assert.strictEqual(res2Status, 409);
  assert.strictEqual(res2Body.success, false);
});

test('Booking System - Reopens Table for non-overlapping time slot (09:00 PM - 10:00 PM)', () => {
  const restaurant = db.get('SELECT id FROM restaurants LIMIT 1');
  const table = db.get('SELECT id FROM restaurant_tables WHERE restaurant_id = ? LIMIT 1', [restaurant.id]);
  const testDate = '2026-09-25';

  // Request tables for 09:00 PM to 10:00 PM (Should NOT overlap with 07:30 PM - 08:30 PM booking)
  const req = {
    params: { id: restaurant.id },
    query: { date: testDate, time: '09:00 PM', endTime: '10:00 PM', guests: '2' }
  };

  let resBody = null;
  const res = {
    json(data) {
      resBody = data;
      return this;
    }
  };

  bookingController.getRestaurantTables(req, res);
  assert.strictEqual(resBody.success, true);
  const targetTable = resBody.data.find(t => t.id === table.id);
  assert.strictEqual(targetTable.status, 'Available');
});
