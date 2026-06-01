const express = require('express');
const router = express.Router();
const statusController = require('../controllers/statusController');

// Route to get the current status of the friend
router.get('/current', statusController.getCurrentStatus);

// Route to update the status of the friend
router.post('/update', statusController.updateStatus);

module.exports = router;