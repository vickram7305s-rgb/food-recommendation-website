const personalityService = require('../services/personalityService');

async function getPersonality(req, res, next) {
  try {
    const userId = req.user ? req.user.id : null;
    const profile = personalityService.computeUserPersonality(userId);
    return res.json({ success: true, data: profile });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getPersonality
};
