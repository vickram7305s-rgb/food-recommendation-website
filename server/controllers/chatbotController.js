const chatbotService = require('../services/chatbotService');
const db = require('../db/database');
const crypto = require('crypto');

async function handleChatMessage(req, res, next) {
  try {
    const { message } = req.body;
    const userId = req.user ? req.user.id : null;

    const result = await chatbotService.processMessage(message, userId);

    // Log chat message in database
    if (message) {
      const userMsgId = crypto.randomUUID();
      const botMsgId = crypto.randomUUID();

      db.run('INSERT INTO chat_messages (id, user_id, role, content) VALUES (?, ?, ?, ?)', [userMsgId, userId, 'user', message]);
      db.run('INSERT INTO chat_messages (id, user_id, role, content, intent, suggested_foods) VALUES (?, ?, ?, ?, ?, ?)', [
        botMsgId, userId, 'assistant', result.reply, result.intent || 'general', JSON.stringify(result.suggested_foods || [])
      ]);
    }

    return res.json({
      success: true,
      data: result
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  handleChatMessage
};
