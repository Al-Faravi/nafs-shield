const express = require('express');
const router = express.Router();
const prayerController = require('../controllers/prayerController');
const { ensureAuthenticated } = require('../middlewares/auth'); // Security Guard

// All routes here require login
router.post('/update', ensureAuthenticated, prayerController.updatePrayer);
router.get('/history', ensureAuthenticated, prayerController.getPrayerHistory);
router.get('/heatmap', ensureAuthenticated, prayerController.getHeatmapData); // Added this

module.exports = router;