const db = require('../db/database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { JWT_SECRET } = require('../middleware/authMiddleware');

async function register(req, res, next) {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and password are required',
        error_code: 'VALIDATION_ERROR'
      });
    }

    const allowedRoles = ['user', 'owner', 'driver', 'admin'];
    const userRole = allowedRoles.includes(role) ? role : 'user';

    const existing = db.get('SELECT id FROM users WHERE email = ?', [email.toLowerCase().trim()]);
    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'A user with this email already exists',
        error_code: 'EMAIL_EXISTS'
      });
    }

    const salt = bcrypt.genSaltSync(10);
    const password_hash = bcrypt.hashSync(password, salt);
    const userId = crypto.randomUUID();

    // Insert user
    db.run('INSERT INTO users (id, name, email, password_hash, role) VALUES (?, ?, ?, ?, ?)', [
      userId, name.trim(), email.toLowerCase().trim(), password_hash, userRole
    ]);

    // Create default preferences record
    const prefId = crypto.randomUUID();
    db.run('INSERT INTO user_preferences (id, user_id) VALUES (?, ?)', [prefId, userId]);

    // Generate JWT Token
    const token = jwt.sign({ id: userId, email, name, role: userRole }, JWT_SECRET, { expiresIn: '7d' });

    return res.status(201).json({
      success: true,
      message: 'Account created successfully',
      data: {
        token,
        user: { id: userId, name, email, role: userRole }
      }
    });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required',
        error_code: 'VALIDATION_ERROR'
      });
    }

    const user = db.get('SELECT * FROM users WHERE email = ?', [email.toLowerCase().trim()]);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
        error_code: 'INVALID_CREDENTIALS'
      });
    }

    const isValidPassword = bcrypt.compareSync(password, user.password_hash);
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
        error_code: 'INVALID_CREDENTIALS'
      });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    return res.json({
      success: true,
      message: 'Logged in successfully',
      data: {
        token,
        user: { id: user.id, name: user.name, email: user.email, role: user.role }
      }
    });
  } catch (err) {
    next(err);
  }
}

async function getMe(req, res, next) {
  try {
    const user = db.get('SELECT id, name, email, role, created_at FROM users WHERE id = ?', [req.user.id]);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
        error_code: 'USER_NOT_FOUND'
      });
    }

    const preferences = db.get('SELECT * FROM user_preferences WHERE user_id = ?', [req.user.id]);

    return res.json({
      success: true,
      data: {
        user,
        preferences: preferences ? {
          ...preferences,
          cuisines: JSON.parse(preferences.cuisines || '[]'),
          avoid_ingredients: JSON.parse(preferences.avoid_ingredients || '[]')
        } : null
      }
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  register,
  login,
  getMe
};
