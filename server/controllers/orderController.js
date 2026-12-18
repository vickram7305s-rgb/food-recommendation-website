const db = require('../db/database');
const crypto = require('crypto');
const aiService = require('../services/aiService');

const orderController = {
  // POST /api/orders
  createOrder: (req, res) => {
    try {
      const {
        userId,
        userName,
        userPhone,
        restaurantId,
        orderType,
        items,
        deliveryAddress,
        couponCode
      } = req.body;

      if (!userName || !userPhone || !restaurantId || !items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'User name, phone, restaurant, and non-empty items array are required.'
        });
      }

      // Calculate totals
      let subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
      let discountAmount = 0;

      if (couponCode) {
        const coupon = db.get(`SELECT * FROM coupons WHERE code = ?`, [couponCode.toUpperCase()]);
        if (coupon && subtotal >= coupon.min_spend) {
          discountAmount = Math.min((subtotal * coupon.discount_percent) / 100, coupon.max_discount);
        }
      }

      const taxAmount = +(subtotal * 0.05).toFixed(2); // 5% GST/Tax
      const deliveryFee = orderType === 'Delivery' ? 40 : 0;
      const totalAmount = +(subtotal - discountAmount + taxAmount + deliveryFee).toFixed(2);

      const orderId = crypto.randomUUID();
      const dateStr = new Date().toISOString().split('T')[0].replace(/-/g, '');
      const randomSuffix = Math.floor(100000 + Math.random() * 900000);
      const orderCode = `ORD${dateStr}${randomSuffix}`;

      db.run(
        `INSERT INTO orders (
          id, order_code, user_id, user_name, user_phone, restaurant_id,
          order_type, items, total_amount, discount_amount, tax_amount,
          delivery_fee, status, payment_status, delivery_address
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          orderId, orderCode, userId || null, userName, userPhone, restaurantId,
          orderType || 'Delivery', JSON.stringify(items), totalAmount, discountAmount,
          taxAmount, deliveryFee, 'Placed', 'Paid', deliveryAddress || ''
        ]
      );

      // Create Payment log
      const paymentId = crypto.randomUUID();
      const transactionRef = `TXN${Date.now()}`;
      db.run(
        `INSERT INTO payments (id, order_id, user_id, amount, payment_method, transaction_ref, verification_status)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [paymentId, orderId, userId || null, totalAmount, 'UPI', transactionRef, 'Verified']
      );

      const createdOrder = db.get(
        `SELECT o.*, r.name as restaurant_name, r.address as restaurant_address, r.image_url as restaurant_image
         FROM orders o
         JOIN restaurants r ON o.restaurant_id = r.id
         WHERE o.id = ?`,
        [orderId]
      );

      if (createdOrder) {
        createdOrder.items = JSON.parse(createdOrder.items || '[]');
      }

      res.status(201).json({
        success: true,
        message: 'Order placed successfully! 🍕',
        data: createdOrder
      });
    } catch (error) {
      console.error('Error creating order:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // GET /api/orders
  getUserOrders: (req, res) => {
    try {
      const { userId, phone } = req.query;

      let query = `
        SELECT o.*, r.name as restaurant_name, r.image_url as restaurant_image
        FROM orders o
        JOIN restaurants r ON o.restaurant_id = r.id
        WHERE 1=1
      `;
      const params = [];

      if (userId) {
        query += ` AND o.user_id = ?`;
        params.push(userId);
      } else if (phone) {
        query += ` AND o.user_phone = ?`;
        params.push(phone);
      }

      query += ` ORDER BY o.created_at DESC`;

      const orders = db.all(query, params).map(o => ({
        ...o,
        items: JSON.parse(o.items || '[]')
      }));

      res.json({
        success: true,
        count: orders.length,
        data: orders
      });
    } catch (error) {
      console.error('Error fetching orders:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // GET /api/orders/:id
  getOrderById: (req, res) => {
    try {
      const { id } = req.params;
      const order = db.get(
        `SELECT o.*, r.name as restaurant_name, r.address as restaurant_address, r.contact_phone as restaurant_phone
         FROM orders o
         JOIN restaurants r ON o.restaurant_id = r.id
         WHERE o.id = ? OR o.order_code = ?`,
        [id, id]
      );

      if (!order) {
        return res.status(404).json({ success: false, message: 'Order not found' });
      }

      order.items = JSON.parse(order.items || '[]');

      res.json({ success: true, data: order });
    } catch (error) {
      console.error('Error fetching order by ID:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // PUT /api/orders/:id/status
  updateOrderStatus: (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!status) {
        return res.status(400).json({ success: false, message: 'Status is required' });
      }

      db.run(`UPDATE orders SET status = ? WHERE id = ?`, [status, id]);

      res.json({ success: true, message: `Order status updated to ${status}` });
    } catch (error) {
      console.error('Error updating order status:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // POST /api/orders/cart-assistant
  getCartAssistantSuggestions: (req, res) => {
    try {
      const { cartItems, budget } = req.body;
      const result = aiService.getCartRecommendations(cartItems || [], budget || 500);
      res.json({ success: true, data: result });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
};

module.exports = orderController;
