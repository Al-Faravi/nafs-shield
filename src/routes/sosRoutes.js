const express = require('express');
const router = express.Router();
const sosController = require('../controllers/sosController');
const { ensureAuthenticated } = require('../middlewares/auth'); // Security Guard

// Triggering SOS requires login to save the log to the correct user
router.post('/trigger', ensureAuthenticated, sosController.triggerSOS);

module.exports = router;