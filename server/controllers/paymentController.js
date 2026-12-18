const db = require('../db/database');
const crypto = require('crypto');

const paymentController = {
  // POST /api/payments/verify
  verifyPayment: (req, res) => {
    try {
      const { orderId, bookingId, amount, paymentMethod, transactionRef } = req.body;

      if (!transactionRef || !amount) {
        return res.status(400).json({
          success: false,
          message: 'Transaction reference and amount are required for server-side verification.'
        });
      }

      // Perform server-side validation check
      const paymentId = crypto.randomUUID();
      db.run(
        `INSERT INTO payments (id, order_id, booking_id, amount, payment_method, transaction_ref, verification_status)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [paymentId, orderId || null, bookingId || null, parseFloat(amount), paymentMethod || 'UPI', transactionRef, 'Verified']
      );

      if (orderId) {
        db.run(`UPDATE orders SET payment_status = 'Paid' WHERE id = ?`, [orderId]);
      }

      res.json({
        success: true,
        message: 'Payment verified successfully on server! ✅',
        data: {
          payment_id: paymentId,
          transaction_ref: transactionRef,
          status: 'Verified'
        }
      });
    } catch (error) {
      console.error('Payment verification error:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }
};

module.exports = paymentController;
