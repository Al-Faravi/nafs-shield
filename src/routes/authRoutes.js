const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// --- VIEWS (Public) ---
router.get('/login', (req, res) => res.render('login'));
router.get('/register', (req, res) => res.render('register'));

// --- ACTIONS (Public) ---
router.post('/register', authController.registerUser);
router.post('/login', authController.loginUser);
router.get('/logout', authController.logoutUser);

module.exports = router;