const db = require('../db/database');
const crypto = require('crypto');

async function submitFeedback(req, res, next) {
  try {
    const { recommendation_id, rating_score, comments } = req.body;
    const userId = req.user.id;

    if (!recommendation_id || !rating_score) {
      return res.status(400).json({
        success: false,
        message: 'recommendation_id and rating_score (1-4) are required',
        error_code: 'VALIDATION_ERROR'
      });
    }

    const rec = db.get('SELECT id FROM recommendations WHERE id = ?', [recommendation_id]);
    if (!rec) {
      return res.status(404).json({
        success: false,
        message: 'Recommendation not found',
        error_code: 'RECOMMENDATION_NOT_FOUND'
      });
    }

    const existing = db.get(
      'SELECT id FROM feedback WHERE user_id = ? AND recommendation_id = ?',
      [userId, recommendation_id]
    );

    if (existing) {
      db.run(
        'UPDATE feedback SET rating_score = ?, comments = ?, created_at = CURRENT_TIMESTAMP WHERE id = ?',
        [Number(rating_score), comments || '', existing.id]
      );
    } else {
      const feedbackId = crypto.randomUUID();
      db.run(
        'INSERT INTO feedback (id, user_id, recommendation_id, rating_score, comments) VALUES (?, ?, ?, ?, ?)',
        [feedbackId, userId, recommendation_id, Number(rating_score), comments || '']
      );
    }

    return res.json({
      success: true,
      message: 'Thank you! Your feedback will personalize future food recommendations.'
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  submitFeedback
};
