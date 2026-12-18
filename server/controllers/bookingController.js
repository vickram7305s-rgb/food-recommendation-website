const db = require('../db/database');
const crypto = require('crypto');

// Convert "08:30 PM", "8:30 PM", "20:30" to minutes from midnight
function parseTimeToMinutes(timeStr) {
  if (!timeStr) return 0;
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if (!match) {
    const parts = timeStr.split(':');
    if (parts.length >= 2) {
      return (parseInt(parts[0], 10) || 0) * 60 + (parseInt(parts[1], 10) || 0);
    }
    return 0;
  }
  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const modifier = match[3] ? match[3].toUpperCase() : null;

  if (modifier === 'PM' && hours < 12) hours += 12;
  if (modifier === 'AM' && hours === 12) hours = 0;

  return hours * 60 + minutes;
}

// Convert minutes back to 12-hour format string (e.g. 1200 -> "08:00 PM")
function minutesToTimeStr(totalMinutes) {
  const normalized = (totalMinutes + 1440) % 1440;
  let hours = Math.floor(normalized / 60);
  const minutes = normalized % 60;
  const modifier = hours >= 12 ? 'PM' : 'AM';
  if (hours === 0) hours = 12;
  else if (hours > 12) hours -= 12;
  const hStr = hours < 10 ? `0${hours}` : `${hours}`;
  const mStr = minutes < 10 ? `0${minutes}` : `${minutes}`;
  return `${hStr}:${mStr} ${modifier}`;
}

const bookingController = {
  // GET /api/restaurants/:id/tables
  getRestaurantTables: (req, res) => {
    try {
      const { id } = req.params;
      const { date, time, endTime, durationMinutes, guests, mood } = req.query;

      const tables = db.all(
        `SELECT * FROM restaurant_tables WHERE restaurant_id = ? ORDER BY table_number ASC`,
        [id]
      );

      // Parse requested time window
      let reqStartMins = 0;
      let reqEndMins = 0;

      if (time) {
        reqStartMins = parseTimeToMinutes(time);
        if (endTime) {
          reqEndMins = parseTimeToMinutes(endTime);
        } else {
          const duration = parseInt(durationMinutes || '60', 10);
          reqEndMins = reqStartMins + duration;
        }
      }

      // Check existing bookings for target date to calculate overlapping slot status
      const existingBookings = date ? db.all(
        `SELECT id, table_id, booking_time, end_time, status FROM bookings 
         WHERE restaurant_id = ? AND booking_date = ? AND status IN ('Confirmed', 'Seated')`,
        [id, date]
      ) : [];

      const bookedTableIds = new Set();
      const bookedSlotInfo = {};

      if (date && time && reqEndMins > reqStartMins) {
        const now = new Date();
        const todayStr = now.toISOString().split('T')[0];
        const currentMins = now.getHours() * 60 + now.getMinutes();

        existingBookings.forEach(b => {
          const bStartMins = parseTimeToMinutes(b.booking_time);
          const bEndMins = b.end_time ? parseTimeToMinutes(b.end_time) : bStartMins + 60;

          // Check if slot has already passed for today
          if (date === todayStr && currentMins >= bEndMins) {
            // Expired booking for today -> table automatically reopens
            return;
          }

          // Overlap condition: (bStart < reqEnd) AND (bEnd > reqStart)
          if (bStartMins < reqEndMins && bEndMins > reqStartMins) {
            bookedTableIds.add(b.table_id);
            bookedSlotInfo[b.table_id] = `${b.booking_time} - ${b.end_time || minutesToTimeStr(bEndMins)}`;
          }
        });
      }

      const updatedTables = tables.map(t => ({
        ...t,
        table_charge: t.table_charge !== undefined && t.table_charge !== null ? t.table_charge : 100,
        status: bookedTableIds.has(t.id) ? 'Booked' : t.status,
        booked_slot: bookedSlotInfo[t.id] || null
      }));

      // Smart Table Recommendation logic based on mood and guests
      let recommendedTableId = null;
      let recommendationReason = "";

      const availableTables = updatedTables.filter(t => t.status === 'Available');

      if (availableTables.length > 0) {
        const guestCount = parseInt(guests || '2');

        if (mood === 'romantic' || mood === 'relaxed') {
          const windowOrCorner = availableTables.find(t => (t.location_zone === 'Window' || t.location_zone === 'Corner') && t.capacity >= guestCount);
          if (windowOrCorner) {
            recommendedTableId = windowOrCorner.id;
            recommendationReason = `Recommended for your ${mood} mood: Quiet & cozy ${windowOrCorner.location_zone.toLowerCase()} side table with a nice view.`;
          }
        } else if (guestCount >= 6) {
          const largeTable = availableTables.find(t => t.capacity >= guestCount) || availableTables.find(t => t.location_zone === 'Outdoor Terrace');
          if (largeTable) {
            recommendedTableId = largeTable.id;
            recommendationReason = `Recommended for your group of ${guestCount}: Spacious ${largeTable.location_zone.toLowerCase()} seating.`;
          }
        }

        if (!recommendedTableId && availableTables.length > 0) {
          const bestFit = availableTables.find(t => t.capacity >= guestCount) || availableTables[0];
          recommendedTableId = bestFit.id;
          recommendationReason = `Ideal table with optimal seating for ${guestCount} guests.`;
        }
      }

      res.json({
        success: true,
        count: updatedTables.length,
        smart_recommendation: {
          table_id: recommendedTableId,
          reason: recommendationReason
        },
        data: updatedTables
      });
    } catch (error) {
      console.error('Error fetching tables:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // POST /api/bookings
  createBooking: (req, res) => {
    try {
      const {
        userId,
        userName,
        userEmail,
        userPhone,
        restaurantId,
        tableId,
        bookingDate,
        bookingTime,
        endTime: customEndTime,
        durationMinutes,
        tableCharge,
        guests,
        specialRequests,
        depositPercentage,
        depositAmount,
        estimatedBillAmount,
        paymentMethod,
        transactionId,
        preOrderedDishes
      } = req.body;

      if (!userName || !userEmail || !userPhone || !restaurantId || !tableId || !bookingDate || !bookingTime) {
        return res.status(400).json({
          success: false,
          message: 'Name, email, phone, restaurant, table, date, and time are required.'
        });
      }

      // Calculate start and end time in minutes
      const reqStartMins = parseTimeToMinutes(bookingTime);
      let calculatedEndTime = customEndTime;
      if (!calculatedEndTime) {
        const duration = parseInt(durationMinutes || '60', 10);
        calculatedEndTime = minutesToTimeStr(reqStartMins + duration);
      }
      const reqEndMins = parseTimeToMinutes(calculatedEndTime);

      // Check double-booking / time-slot overlap prevention constraint
      const existingBookings = db.all(
        `SELECT id, booking_time, end_time FROM bookings 
         WHERE restaurant_id = ? AND table_id = ? AND booking_date = ? AND status IN ('Confirmed', 'Seated')`,
        [restaurantId, tableId, bookingDate]
      );

      const hasOverlap = existingBookings.some(b => {
        const bStartMins = parseTimeToMinutes(b.booking_time);
        const bEndMins = b.end_time ? parseTimeToMinutes(b.end_time) : bStartMins + 60;
        return (bStartMins < reqEndMins && bEndMins > reqStartMins);
      });

      if (hasOverlap) {
        return res.status(409).json({
          success: false,
          message: `Sorry! This table is already booked for an overlapping time slot (${bookingTime} - ${calculatedEndTime}). Please choose another table or time slot.`
        });
      }

      // Fetch table details to get default table_charge if not provided
      const tableRecord = db.get(`SELECT table_charge FROM restaurant_tables WHERE id = ?`, [tableId]);
      const finalTableCharge = tableCharge !== undefined && tableCharge !== null 
        ? parseFloat(tableCharge) 
        : (tableRecord?.table_charge || 100);

      const bookingId = crypto.randomUUID();
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const dateStr = bookingDate.replace(/-/g, '');
      const bookingCode = `MF${dateStr}${randomSuffix}`;
      const txnRef = transactionId || `TXN_DEP_${Date.now().toString().slice(-6)}${Math.floor(100 + Math.random() * 900)}`;

      const depPercentage = parseInt(depositPercentage || 20);
      const depAmount = parseFloat(depositAmount || 0);
      const estBill = parseFloat(estimatedBillAmount || 0);
      const method = paymentMethod || 'UPI';
      const dishesJson = JSON.stringify(preOrderedDishes || []);

      const qrCodeData = JSON.stringify({
        code: bookingCode,
        restaurant_id: restaurantId,
        table_id: tableId,
        date: bookingDate,
        time: bookingTime,
        end_time: calculatedEndTime,
        table_charge: finalTableCharge,
        guests: guests || 2,
        deposit_amount: depAmount,
        transaction_id: txnRef,
        pre_ordered_dishes_count: Array.isArray(preOrderedDishes) ? preOrderedDishes.length : 0
      });

      db.run(
        `INSERT INTO bookings (
          id, booking_code, user_id, user_name, user_email, user_phone,
          restaurant_id, table_id, booking_date, booking_time, end_time, table_charge, guests,
          special_requests, deposit_percentage, deposit_amount, estimated_bill_amount,
          payment_status, payment_transaction_id, payment_method, pre_ordered_dishes, status, qr_code_data
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          bookingId, bookingCode, userId || null, userName, userEmail, userPhone,
          restaurantId, tableId, bookingDate, bookingTime, calculatedEndTime, finalTableCharge, parseInt(guests || 2),
          specialRequests || '', depPercentage, depAmount, estBill,
          'Paid', txnRef, method, dishesJson, 'Confirmed', qrCodeData
        ]
      );

      // Create Payment entry
      if (depAmount > 0) {
        const paymentId = crypto.randomUUID();
        db.run(
          `INSERT INTO payments (
            id, booking_id, user_id, amount, payment_method, transaction_ref, verification_status
          ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [paymentId, bookingId, userId || null, depAmount, method, txnRef, 'Verified']
        );
      }

      // Fetch created booking with restaurant and table details
      const createdBooking = db.get(
        `SELECT b.*, r.name as restaurant_name, r.address as restaurant_address, r.image_url as restaurant_image,
                t.table_number, t.capacity as table_capacity, t.location_zone as table_zone
         FROM bookings b
         JOIN restaurants r ON b.restaurant_id = r.id
         JOIN restaurant_tables t ON b.table_id = t.id
         WHERE b.id = ?`,
        [bookingId]
      );

      res.status(201).json({
        success: true,
        message: 'Table booked with advance deposit successfully! 🎉',
        data: createdBooking
      });
    } catch (error) {
      console.error('Error creating booking:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // GET /api/bookings
  getUserBookings: (req, res) => {
    try {
      const { userId, email } = req.query;

      let query = `
        SELECT b.*, r.name as restaurant_name, r.address as restaurant_address, r.image_url as restaurant_image,
               t.table_number, t.location_zone as table_zone
        FROM bookings b
        JOIN restaurants r ON b.restaurant_id = r.id
        JOIN restaurant_tables t ON b.table_id = t.id
        WHERE 1=1
      `;
      const params = [];

      if (userId) {
        query += ` AND b.user_id = ?`;
        params.push(userId);
      } else if (email) {
        query += ` AND b.user_email = ?`;
        params.push(email);
      }

      query += ` ORDER BY b.created_at DESC`;

      const rawBookings = db.all(query, params);
      const bookings = rawBookings.map(b => ({
        ...b,
        pre_ordered_dishes: JSON.parse(b.pre_ordered_dishes || '[]')
      }));

      res.json({
        success: true,
        count: bookings.length,
        data: bookings
      });
    } catch (error) {
      console.error('Error fetching user bookings:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // GET /api/bookings/:id
  getBookingById: (req, res) => {
    try {
      const { id } = req.params;
      const booking = db.get(
        `SELECT b.*, r.name as restaurant_name, r.address as restaurant_address, r.image_url as restaurant_image, r.contact_phone as restaurant_phone,
                t.table_number, t.capacity as table_capacity, t.location_zone as table_zone
         FROM bookings b
         JOIN restaurants r ON b.restaurant_id = r.id
         JOIN restaurant_tables t ON b.table_id = t.id
         WHERE b.id = ? OR b.booking_code = ?`,
        [id, id]
      );

      if (!booking) {
        return res.status(404).json({ success: false, message: 'Booking not found' });
      }

      booking.pre_ordered_dishes = JSON.parse(booking.pre_ordered_dishes || '[]');

      res.json({ success: true, data: booking });
    } catch (error) {
      console.error('Error fetching booking by ID:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // PUT /api/bookings/:id/cancel
  cancelBooking: (req, res) => {
    try {
      const { id } = req.params;
      const booking = db.get(`SELECT * FROM bookings WHERE id = ?`, [id]);

      if (!booking) {
        return res.status(404).json({ success: false, message: 'Booking not found' });
      }

      db.run(`UPDATE bookings SET status = 'Cancelled', payment_status = 'Refunded' WHERE id = ?`, [id]);

      res.json({
        success: true,
        message: 'Reservation cancelled successfully. Advance deposit refund processed to original payment method! 💳'
      });
    } catch (error) {
      console.error('Error cancelling booking:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }
};

module.exports = bookingController;
