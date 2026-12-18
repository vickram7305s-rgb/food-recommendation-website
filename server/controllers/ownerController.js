const db = require('../db/database');
const crypto = require('crypto');

const ownerController = {
  // GET /api/owner/dashboard
  getOwnerDashboard: (req, res) => {
    try {
      const { restaurantId } = req.query;

      const restaurant = restaurantId 
        ? db.get(`SELECT * FROM restaurants WHERE id = ?`, [restaurantId])
        : db.get(`SELECT * FROM restaurants LIMIT 1`);

      if (!restaurant) {
        return res.status(404).json({ success: false, message: 'No restaurant found' });
      }

      const activeOrders = db.all(
        `SELECT o.*, u.name as user_name FROM orders o LEFT JOIN users u ON o.user_id = u.id WHERE o.restaurant_id = ? ORDER BY o.created_at DESC LIMIT 10`,
        [restaurant.id]
      ).map(o => ({ ...o, items: JSON.parse(o.items || '[]') }));

      const bookings = db.all(
        `SELECT b.*, t.table_number, t.location_zone FROM bookings b JOIN restaurant_tables t ON b.table_id = t.id WHERE b.restaurant_id = ? ORDER BY b.created_at DESC LIMIT 15`,
        [restaurant.id]
      ).map(b => ({
        ...b,
        pre_ordered_dishes: JSON.parse(b.pre_ordered_dishes || '[]')
      }));

      const tables = db.all(`SELECT * FROM restaurant_tables WHERE restaurant_id = ? ORDER BY table_number ASC`, [restaurant.id]);

      const totalRevenue = db.get(`SELECT SUM(total_amount) as rev FROM orders WHERE restaurant_id = ? AND payment_status = 'Paid'`, [restaurant.id]);

      res.json({
        success: true,
        data: {
          restaurant,
          stats: {
            active_orders_count: activeOrders.length,
            bookings_count: bookings.length,
            available_tables_count: tables.filter(t => t.status === 'Available').length,
            total_revenue: totalRevenue ? totalRevenue.rev || 0 : 0
          },
          active_orders: activeOrders,
          bookings,
          tables
        }
      });
    } catch (error) {
      console.error('Owner dashboard error:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // PUT /api/owner/tables/:id/status
  updateTableStatus: (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body; // 'Available', 'Booked', 'Unavailable'
      db.run(`UPDATE restaurant_tables SET status = ? WHERE id = ?`, [status, id]);
      res.json({ success: true, message: `Table status updated to ${status}` });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // POST /api/owner/tables
  addTable: (req, res) => {
    try {
      const { restaurantId, tableNumber, capacity, locationZone, tableCharge } = req.body;
      if (!restaurantId || !tableNumber) {
        return res.status(400).json({ success: false, message: 'Restaurant ID and Table Number are required' });
      }
      const tableId = crypto.randomUUID();
      const charge = tableCharge !== undefined && tableCharge !== null ? parseFloat(tableCharge) : 100;
      db.run(
        `INSERT INTO restaurant_tables (id, restaurant_id, table_number, capacity, location_zone, status, table_charge, position_x, position_y)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [tableId, restaurantId, tableNumber, parseInt(capacity || 4), locationZone || 'Main Floor', 'Available', charge, 50, 50]
      );
      res.status(201).json({ success: true, message: `Table ${tableNumber} created successfully with ₹${charge} charge!` });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // PUT /api/owner/tables/:id/charge
  updateTableCharge: (req, res) => {
    try {
      const { id } = req.params;
      const { tableCharge } = req.body;
      const charge = parseFloat(tableCharge || 100);
      db.run(`UPDATE restaurant_tables SET table_charge = ? WHERE id = ?`, [charge, id]);
      res.json({ success: true, message: `Table charge updated to ₹${charge}` });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // DELETE /api/owner/tables/:id
  deleteTable: (req, res) => {
    try {
      const { id } = req.params;
      db.run(`DELETE FROM restaurant_tables WHERE id = ?`, [id]);
      res.json({ success: true, message: 'Table removed from floor plan' });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // PUT /api/owner/bookings/:id/status
  updateBookingStatus: (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body; // 'Confirmed', 'Seated', 'Completed', 'Cancelled'
      db.run(`UPDATE bookings SET status = ? WHERE id = ?`, [status, id]);
      res.json({ success: true, message: `Reservation status updated to ${status}` });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
};

module.exports = ownerController;
