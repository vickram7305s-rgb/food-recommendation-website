const express = require('express');
const router = express.Router();
const diningGroupController = require('../controllers/diningGroupController');

router.post('/', diningGroupController.createGroup);
router.get('/:code', diningGroupController.getGroupByCode);
router.post('/:code/join', diningGroupController.joinGroup);
router.post('/:code/vote', diningGroupController.voteDish);
router.post('/:code/split', diningGroupController.calculateSplitBill);

module.exports = router;
