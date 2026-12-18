const socketIo = require('socket.io');
const db = require('../db/database');

let io = null;

function initSocket(server) {
  io = socketIo(server, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST']
    }
  });

  io.on('connection', (socket) => {
    console.log(`📡 Socket client connected: ${socket.id}`);

    // Order Tracking Room
    socket.on('join_order_room', (orderId) => {
      if (orderId) {
        socket.join(`order_${orderId}`);
        console.log(`📌 Socket ${socket.id} joined room order_${orderId}`);
      }
    });

    // Driver Live GPS Broadcast
    socket.on('update_driver_location', (data) => {
      const { orderId, driverId, lat, lng, status } = data || {};
      if (orderId && lat && lng) {
        // Broadcast location update to customer tracking room
        io.to(`order_${orderId}`).emit('driver_location_changed', {
          orderId,
          driverId,
          lat,
          lng,
          status,
          timestamp: new Date().toISOString()
        });

        // Update driver coordinates in database
        try {
          if (driverId) {
            db.run(
              `UPDATE delivery_partners SET current_lat = ?, current_lng = ? WHERE id = ? OR user_id = ?`,
              [lat, lng, driverId, driverId]
            );
          }
        } catch (e) {
          console.warn('Could not persist driver location:', e.message);
        }
      }
    });

    // Order Status Update Broadcast
    socket.on('update_order_status', (data) => {
      const { orderId, status, estimatedTime } = data || {};
      if (orderId && status) {
        try {
          db.run(`UPDATE orders SET status = ? WHERE id = ? OR order_code = ?`, [status, orderId, orderId]);
        } catch (e) {
          console.warn('Could not update order status in DB:', e.message);
        }

        io.to(`order_${orderId}`).emit('order_status_updated', {
          orderId,
          status,
          estimatedTime,
          updatedAt: new Date().toISOString()
        });
      }
    });

    // Group Food Decision Room
    socket.on('join_group_room', (groupId) => {
      if (groupId) {
        socket.join(`group_${groupId}`);
      }
    });

    socket.on('submit_group_vote', (data) => {
      const { groupId, userName, vote } = data || {};
      if (groupId) {
        io.to(`group_${groupId}`).emit('group_vote_received', {
          userName,
          vote,
          timestamp: new Date().toISOString()
        });
      }
    });

    socket.on('disconnect', () => {
      console.log(`📡 Socket client disconnected: ${socket.id}`);
    });
  });

  return io;
}

function getIo() {
  return io;
}

module.exports = {
  initSocket,
  getIo
};
