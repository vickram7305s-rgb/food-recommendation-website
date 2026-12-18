const express = require('express');
const router = express.Router();
const journalController = require('../controllers/journalController');

router.get('/', journalController.getJournalEntries);
router.post('/', journalController.addJournalEntry);
router.get('/time-machine', journalController.getFoodTimeMachine);

module.exports = router;
