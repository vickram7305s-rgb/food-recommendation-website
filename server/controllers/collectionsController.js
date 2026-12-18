const db = require('../db/database');
const crypto = require('crypto');

async function getCollections(req, res, next) {
  try {
    const userId = req.user.id;
    const collections = db.all('SELECT * FROM food_collections WHERE user_id = ? ORDER BY created_at DESC', [userId]);
    const formatted = collections.map(c => ({
      ...c,
      is_private: Boolean(c.is_private),
      food_ids: JSON.parse(c.food_ids || '[]')
    }));
    return res.json({ success: true, data: formatted });
  } catch (err) {
    next(err);
  }
}

async function createCollection(req, res, next) {
  try {
    const userId = req.user.id;
    const { title, description, is_private, food_ids } = req.body;

    if (!title) {
      return res.status(400).json({ success: false, message: 'Collection title is required' });
    }

    const id = crypto.randomUUID();
    db.run(
      'INSERT INTO food_collections (id, user_id, title, description, is_private, food_ids) VALUES (?, ?, ?, ?, ?, ?)',
      [id, userId, title.trim(), description || '', is_private ? 1 : 0, JSON.stringify(food_ids || [])]
    );

    return res.status(201).json({ success: true, message: 'Collection created successfully', data: { id } });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getCollections,
  createCollection
};
