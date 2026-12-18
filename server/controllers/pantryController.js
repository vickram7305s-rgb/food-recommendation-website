const pantryService = require('../services/pantryService');
const db = require('../db/database');
const crypto = require('crypto');

async function getPantryItems(req, res, next) {
  try {
    const userId = req.user.id;
    const items = db.all('SELECT * FROM pantry_items WHERE user_id = ? ORDER BY created_at DESC', [userId]);
    return res.json({ success: true, data: items });
  } catch (err) {
    next(err);
  }
}

async function addPantryItem(req, res, next) {
  try {
    const userId = req.user.id;
    const { ingredient_name, quantity, unit, expiry_date } = req.body;

    if (!ingredient_name) {
      return res.status(400).json({ success: false, message: 'ingredient_name is required' });
    }

    const id = crypto.randomUUID();
    db.run(
      'INSERT INTO pantry_items (id, user_id, ingredient_name, quantity, unit, expiry_date) VALUES (?, ?, ?, ?, ?, ?)',
      [id, userId, ingredient_name.trim(), Number(quantity || 1), unit || 'pcs', expiry_date || null]
    );

    return res.status(201).json({ success: true, message: 'Ingredient added to pantry', data: { id } });
  } catch (err) {
    next(err);
  }
}

async function deletePantryItem(req, res, next) {
  try {
    const { id } = req.params;
    db.run('DELETE FROM pantry_items WHERE id = ? AND user_id = ?', [id, req.user.id]);
    return res.json({ success: true, message: 'Item deleted from pantry' });
  } catch (err) {
    next(err);
  }
}

async function matchPantryRecipes(req, res, next) {
  try {
    const { ingredients } = req.body;
    const matched = pantryService.matchPantryRecipes(ingredients || []);
    return res.json({ success: true, data: matched });
  } catch (err) {
    next(err);
  }
}

async function transformLeftovers(req, res, next) {
  try {
    const { leftovers } = req.body;
    const transformations = pantryService.transformLeftovers(leftovers || []);
    return res.json({ success: true, data: transformations });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getPantryItems,
  addPantryItem,
  deletePantryItem,
  matchPantryRecipes,
  transformLeftovers
};
