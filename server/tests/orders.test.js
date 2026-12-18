const test = require('node:test');
const assert = require('node:assert');
const db = require('../db/database');
const orderController = require('../controllers/orderController');
const paymentController = require('../controllers/paymentController');

test('Order & Payment System - Create Order & Verify Server-Side Payment', () => {
  const restaurant = db.get('SELECT id FROM restaurants LIMIT 1');
  const food = db.get('SELECT * FROM food_items WHERE restaurant_id = ? LIMIT 1', [restaurant.id]) || db.get('SELECT * FROM food_items LIMIT 1');

  const reqOrder = {
    body: {
      userName: 'Bob Test',
      userPhone: '+91 98765 00000',
      restaurantId: restaurant.id,
      orderType: 'Delivery',
      items: [
        { food_id: food.id, name: food.name, price: 250, quantity: 2 }
      ],
      deliveryAddress: '123 Test Street, Bengaluru'
    }
  };

  let resCode = null;
  let resData = null;

  const resOrder = {
    status(code) {
      resCode = code;
      return this;
    },
    json(data) {
      resData = data;
      return this;
    }
  };

  orderController.createOrder(reqOrder, resOrder);
  assert.strictEqual(resCode, 201);
  assert.strictEqual(resData.success, true);
  assert.ok(resData.data.order_code);

  // Verify Payment Server-side
  const reqPay = {
    body: {
      orderId: resData.data.id,
      amount: resData.data.total_amount,
      paymentMethod: 'UPI',
      transactionRef: `TXNTEST${Date.now()}`
    }
  };

  let payCode = null;
  let payData = null;

  const resPay = {
    status(code) {
      payCode = code;
      return this;
    },
    json(data) {
      payData = data;
      return this;
    }
  };

  paymentController.verifyPayment(reqPay, resPay);
  assert.strictEqual(payData.success, true);
  assert.strictEqual(payData.data.status, 'Verified');
});
