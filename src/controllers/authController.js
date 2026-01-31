const User = require('../models/User');
const bcrypt = require('bcryptjs');
const passport = require('passport');

// 1. Registration Logic
exports.registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        // Check for duplicates
        let user = await User.findOne({ email });
        if (user) {
            return res.render('register', { error: 'Email already exists' });
        }

        // Create new user
        user = new User({ name, email, password });

        // Hash password
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        await user.save();
        res.redirect('/auth/login');
    } catch (err) {
        console.error(err);
        res.render('register', { error: 'Server Error during registration' });
    }
};

// 2. Login Logic
exports.loginUser = (req, res, next) => {
    passport.authenticate('local', {
        successRedirect: '/',       // Go to dashboard on success
        failureRedirect: '/auth/login', // Go back to login on fail
        failureFlash: false
    })(req, res, next);
};

// 3. Logout Logic
exports.logoutUser = (req, res, next) => {
    req.logout((err) => {
        if (err) { return next(err); }
        res.redirect('/auth/login');
    });
};