const visionService = require('../services/visionService');

async function classifyImage(req, res, next) {
  try {
    const { filename } = req.body;
    const result = await visionService.classifyFoodImage(filename || 'food.jpg');
    return res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  classifyImage
};
