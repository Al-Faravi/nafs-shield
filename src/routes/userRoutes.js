const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { ensureAuthenticated } = require('../middlewares/auth');

// Route for Relapse or Streak Increment
router.post('/streak', ensureAuthenticated, userController.updateStreak);

module.exports = router;