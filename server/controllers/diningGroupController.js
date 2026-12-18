const db = require('../db/database');
const crypto = require('crypto');

function generateGroupCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = 'TRIBE';
  for (let i = 0; i < 3; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

const diningGroupController = {
  // POST /api/dining-groups
  createGroup: (req, res) => {
    try {
      const { title, creatorName, creatorId, restaurantId, tableId, bookingId, totalAmount } = req.body;

      if (!title || !creatorName) {
        return res.status(400).json({ success: false, message: 'Group title and creator name are required' });
      }

      const id = crypto.randomUUID();
      const groupCode = generateGroupCode();
      const cId = creatorId || crypto.randomUUID();
      const members = [
        { id: cId, name: creatorName, isCreator: true, shareAmount: 0, isPaid: false }
      ];

      db.run(
        `INSERT INTO dining_groups (
          id, group_code, creator_id, title, restaurant_id, table_id, booking_id, total_amount, members, votes, bill_splits, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id, groupCode, cId, title,
          restaurantId || null, tableId || null, bookingId || null,
          parseFloat(totalAmount || 0),
          JSON.stringify(members),
          JSON.stringify({}),
          JSON.stringify([]),
          'active'
        ]
      );

      const created = db.get(`SELECT * FROM dining_groups WHERE id = ?`, [id]);
      created.members = JSON.parse(created.members || '[]');
      created.votes = JSON.parse(created.votes || '{}');
      created.bill_splits = JSON.parse(created.bill_splits || '[]');

      res.status(201).json({
        success: true,
        message: `Group Dining Room "${title}" created! Group Code: ${groupCode}`,
        data: created
      });
    } catch (error) {
      console.error('Error creating dining group:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // GET /api/dining-groups/:code
  getGroupByCode: (req, res) => {
    try {
      const { code } = req.params;
      const group = db.get(`SELECT * FROM dining_groups WHERE group_code = ? OR id = ?`, [code.toUpperCase(), code]);

      if (!group) {
        return res.status(404).json({ success: false, message: 'Dining group room not found. Please check code.' });
      }

      group.members = JSON.parse(group.members || '[]');
      group.votes = JSON.parse(group.votes || '{}');
      group.bill_splits = JSON.parse(group.bill_splits || '[]');

      // Fetch restaurant info if attached
      let restaurant = null;
      if (group.restaurant_id) {
        restaurant = db.get(`SELECT * FROM restaurants WHERE id = ?`, [group.restaurant_id]);
      }

      res.json({
        success: true,
        data: {
          ...group,
          restaurant
        }
      });
    } catch (error) {
      console.error('Error fetching dining group:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // POST /api/dining-groups/:code/join
  joinGroup: (req, res) => {
    try {
      const { code } = req.params;
      const { userName, userId } = req.body;

      if (!userName) {
        return res.status(400).json({ success: false, message: 'Your name is required to join the room' });
      }

      const group = db.get(`SELECT * FROM dining_groups WHERE group_code = ? OR id = ?`, [code.toUpperCase(), code]);

      if (!group) {
        return res.status(404).json({ success: false, message: 'Group room not found' });
      }

      const members = JSON.parse(group.members || '[]');
      const memberId = userId || crypto.randomUUID();

      const existing = members.find(m => m.name.toLowerCase() === userName.toLowerCase() || (userId && m.id === userId));

      if (!existing) {
        members.push({
          id: memberId,
          name: userName,
          isCreator: false,
          shareAmount: 0,
          isPaid: false
        });

        db.run(`UPDATE dining_groups SET members = ? WHERE id = ?`, [JSON.stringify(members), group.id]);
      }

      res.json({
        success: true,
        message: `Welcome to ${group.title}, ${userName}!`,
        memberId: existing ? existing.id : memberId
      });
    } catch (error) {
      console.error('Error joining group:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // POST /api/dining-groups/:code/vote
  voteDish: (req, res) => {
    try {
      const { code } = req.params;
      const { foodId, foodName, userId, userName } = req.body;

      if (!foodId || !userName) {
        return res.status(400).json({ success: false, message: 'Food ID and User Name required' });
      }

      const group = db.get(`SELECT * FROM dining_groups WHERE group_code = ? OR id = ?`, [code.toUpperCase(), code]);

      if (!group) {
        return res.status(404).json({ success: false, message: 'Group not found' });
      }

      const votes = JSON.parse(group.votes || '{}');
      if (!votes[foodId]) {
        votes[foodId] = { name: foodName || 'Dish', voters: [] };
      }

      const voterIndex = votes[foodId].voters.findIndex(v => v.name === userName);

      if (voterIndex >= 0) {
        votes[foodId].voters.splice(voterIndex, 1); // toggle off
      } else {
        votes[foodId].voters.push({ id: userId || userName, name: userName });
      }

      db.run(`UPDATE dining_groups SET votes = ? WHERE id = ?`, [JSON.stringify(votes), group.id]);

      res.json({
        success: true,
        message: 'Vote updated successfully',
        votes
      });
    } catch (error) {
      console.error('Error voting dish:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // POST /api/dining-groups/:code/split
  calculateSplitBill: (req, res) => {
    try {
      const { code } = req.params;
      const { splitMode, customSplits, totalBillAmount } = req.body;

      const group = db.get(`SELECT * FROM dining_groups WHERE group_code = ? OR id = ?`, [code.toUpperCase(), code]);

      if (!group) {
        return res.status(404).json({ success: false, message: 'Group not found' });
      }

      const members = JSON.parse(group.members || '[]');
      const mode = splitMode || 'equal';
      const totalAmount = parseFloat(totalBillAmount || group.total_amount || 0);

      let updatedMembers = [];
      let billSplits = [];

      if (mode === 'equal') {
        const perPersonShare = members.length > 0 ? (totalAmount / members.length) : 0;
        updatedMembers = members.map(m => ({
          ...m,
          shareAmount: Math.round(perPersonShare * 100) / 100
        }));
      } else if (mode === 'custom' || mode === 'by_dishes') {
        updatedMembers = members.map(m => {
          const customVal = customSplits && customSplits[m.id] ? parseFloat(customSplits[m.id]) : 0;
          return {
            ...m,
            shareAmount: customVal
          };
        });
      }

      billSplits = updatedMembers.map(m => ({
        memberId: m.id,
        memberName: m.name,
        shareAmount: m.shareAmount,
        upiPaymentUri: `upi://pay?pa=mood2food@upi&pn=${encodeURIComponent('Mood2Food Restaurant Dining')}&am=${m.shareAmount}&cu=INR&tn=${encodeURIComponent(`Split Share for ${group.title}`)}`,
        status: m.isPaid ? 'Paid' : 'Pending'
      }));

      db.run(
        `UPDATE dining_groups SET split_mode = ?, total_amount = ?, members = ?, bill_splits = ?, status = 'settled' WHERE id = ?`,
        [mode, totalAmount, JSON.stringify(updatedMembers), JSON.stringify(billSplits), group.id]
      );

      res.json({
        success: true,
        message: `Bill split calculated! Each member can now pay their individual share.`,
        split_mode: mode,
        total_amount: totalAmount,
        members: updatedMembers,
        bill_splits: billSplits
      });
    } catch (error) {
      console.error('Error calculating split bill:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }
};

module.exports = diningGroupController;
