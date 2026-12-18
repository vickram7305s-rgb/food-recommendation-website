const db = require('../db/database');
const crypto = require('crypto');
const nlpService = require('../services/nlpService');
const aiService = require('../services/aiService');

async function analyzeMood(req, res, next) {
  try {
    const { input } = req.body;

    if (!input || typeof input !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Valid mood text or mood tag input is required',
        error_code: 'INVALID_MOOD_INPUT'
      });
    }

    const analysis = await nlpService.analyzeMood(input);
    const analysisId = crypto.randomUUID();
    const userId = req.user ? req.user.id : null;

    db.run(
      `INSERT INTO mood_analyses (
        id, user_id, raw_input, detected_mood, confidence_score, context_keywords, explanation, is_safety_trigger
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        analysisId,
        userId,
        input,
        analysis.detected_mood,
        analysis.confidence_score,
        JSON.stringify(analysis.context_keywords),
        analysis.explanation,
        analysis.is_safety_trigger ? 1 : 0
      ]
    );

    return res.json({
      success: true,
      data: {
        id: analysisId,
        raw_input: input,
        detected_mood: analysis.detected_mood,
        confidence_score: analysis.confidence_score,
        context_keywords: analysis.context_keywords,
        explanation: analysis.explanation,
        is_safety_trigger: analysis.is_safety_trigger
      }
    });
  } catch (err) {
    next(err);
  }
}

async function discoverMood(req, res, next) {
  try {
    const { history = [], latestUserMsg = '' } = req.body;
    const discovery = await aiService.discoverMood(history, latestUserMsg);
    return res.json({
      success: true,
      data: discovery
    });
  } catch (err) {
    next(err);
  }
}

async function getMoodHistory(req, res, next) {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required for mood history',
        error_code: 'UNAUTHORIZED'
      });
    }

    const history = db.all(
      `SELECT id, raw_input, detected_mood, confidence_score, context_keywords, explanation, created_at
       FROM mood_analyses
       WHERE user_id = ?
       ORDER BY created_at DESC
       LIMIT 50`,
      [req.user.id]
    );

    const formatted = history.map(item => ({
      ...item,
      context_keywords: JSON.parse(item.context_keywords || '[]')
    }));

    return res.json({
      success: true,
      data: formatted
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  analyzeMood,
  discoverMood,
  getMoodHistory
};
