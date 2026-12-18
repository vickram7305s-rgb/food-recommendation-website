const db = require('../db/database');
const { getIo } = require('../services/socketService');

// Get driver profile or create default driver record
function getDeliveryProfile(req, res) {
  try {
    const userId = req.user?.id || 'driver-101';
    let driver = db.get('SELECT * FROM delivery_partners WHERE user_id = ? OR id = ?', [userId, userId]);

    if (!driver) {
      const driverId = `driver-${Date.now()}`;
      const name = req.user?.name || 'Speedy Rider';
      const phone = '9876543210';
      db.run(
        `INSERT INTO delivery_partners (id, user_id, name, phone, vehicle_type, vehicle_number, status, current_lat, current_lng, rating, total_deliveries, earnings_today)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [driverId, userId, name, phone, 'Electric Bike', 'TN-01-AB-1234', 'Online', 11.6643, 78.1460, 4.9, 14, 850]
      );
      driver = db.get('SELECT * FROM delivery_partners WHERE id = ?', [driverId]);
    }

    return res.json({ success: true, driver });
  } catch (err) {
    console.error('Error fetching delivery profile:', err);
    return res.status(500).json({ success: false, message: 'Failed to fetch delivery profile' });
  }
}

// Toggle Online / Offline status
function toggleStatus(req, res) {
  try {
    const userId = req.user?.id || 'driver-101';
    const { status } = req.body;
    const newStatus = status === 'Online' ? 'Online' : 'Offline';

    let driver = db.get('SELECT * FROM delivery_partners WHERE user_id = ? OR id = ?', [userId, userId]);
    if (!driver) {
      getDeliveryProfile(req, res);
      return;
    }

    db.run('UPDATE delivery_partners SET status = ? WHERE id = ?', [newStatus, driver.id]);
    driver.status = newStatus;

    return res.json({ success: true, message: `Status updated to ${newStatus}`, driver });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
}

// Get active delivery requests waiting for pickup
function getAvailableDeliveries(req, res) {
  try {
    const orders = db.all(`
      SELECT o.*, r.name as restaurant_name, r.address as restaurant_address, r.image_url as restaurant_image
      FROM orders o
      LEFT JOIN restaurants r ON o.restaurant_id = r.id
      WHERE o.status IN ('Placed', 'Accepted', 'Preparing', 'Ready for Pickup', 'Out for Delivery')
      ORDER BY o.created_at DESC
      LIMIT 20
    `);

    const formatted = orders.map(o => ({
      ...o,
      items: typeof o.items === 'string' ? JSON.parse(o.items || '[]') : o.items
    }));

    return res.json({ success: true, deliveries: formatted });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
}

// Accept a delivery task
function acceptDelivery(req, res) {
  try {
    const { orderId } = req.params;
    const userId = req.user?.id || 'driver-101';
    const driver = db.get('SELECT * FROM delivery_partners WHERE user_id = ? OR id = ?', [userId, userId]);

    const order = db.get('SELECT * FROM orders WHERE id = ? OR order_code = ?', [orderId, orderId]);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    db.run('UPDATE orders SET status = ? WHERE id = ?', ['Delivery Partner Assigned', order.id]);

    const io = getIo();
    if (io) {
      io.to(`order_${order.id}`).emit('order_status_updated', {
        orderId: order.id,
        status: 'Delivery Partner Assigned',
        driverName: driver ? driver.name : 'Rider Alex',
        driverPhone: driver ? driver.phone : '9876543210',
        timestamp: new Date().toISOString()
      });
    }

    return res.json({
      success: true,
      message: 'Delivery task accepted!',
      orderId: order.id,
      status: 'Delivery Partner Assigned'
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
}

// Update order status (Picked Up, Out for Delivery, Delivered)
function updateDeliveryStatus(req, res) {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const validStatuses = ['Accepted', 'Preparing', 'Ready for Pickup', 'Picked Up', 'Out for Delivery', 'Arriving', 'Delivered'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    db.run('UPDATE orders SET status = ? WHERE id = ? OR order_code = ?', [status, orderId, orderId]);

    const io = getIo();
    if (io) {
      io.to(`order_${orderId}`).emit('order_status_updated', {
        orderId,
        status,
        updatedAt: new Date().toISOString()
      });
    }

    return res.json({ success: true, message: `Order status updated to ${status}`, orderId, status });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
}

// Update GPS coordinates
function updateLocation(req, res) {
  try {
    const userId = req.user?.id || 'driver-101';
    const { lat, lng, orderId } = req.body;

    if (lat && lng) {
      db.run(
        `UPDATE delivery_partners SET current_lat = ?, current_lng = ? WHERE user_id = ? OR id = ?`,
        [lat, lng, userId, userId]
      );

      const io = getIo();
      if (io && orderId) {
        io.to(`order_${orderId}`).emit('driver_location_changed', {
          orderId,
          lat,
          lng,
          timestamp: new Date().toISOString()
        });
      }
    }

    return res.json({ success: true, lat, lng });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
}

module.exports = {
  getDeliveryProfile,
  toggleStatus,
  getAvailableDeliveries,
  acceptDelivery,
  updateDeliveryStatus,
  updateLocation
};
