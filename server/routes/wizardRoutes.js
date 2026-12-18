const express = require('express');
const router = express.Router();
const wizardController = require('../controllers/wizardController');

router.post('/wizard', wizardController.processWizard);
router.get('/budget-combinator', wizardController.combineBudgetMeal);
router.post('/budget-combinator', wizardController.combineBudgetMeal);
router.post('/substitutions', wizardController.getSubstitutions);

module.exports = router;
