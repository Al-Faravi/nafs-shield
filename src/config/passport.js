const LocalStrategy = require('passport-local').Strategy;
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

module.exports = function(passport) {
    // 1. Define Local Strategy
    passport.use(new LocalStrategy({ usernameField: 'email' }, async (email, password, done) => {
        try {
            // Find User by Email
            const user = await User.findOne({ email: email });
            
            if (!user) {
                return done(null, false, { message: 'This email is not registered' });
            }

            // Match Password
            const isMatch = await bcrypt.compare(password, user.password);
            
            if (isMatch) {
                return done(null, user); // Success
            } else {
                return done(null, false, { message: 'Password incorrect' }); // Fail
            }
        } catch (err) {
            console.error(err);
            return done(err);
        }
    }));

    // 2. Serialize User (Store ID in Session Cookie)
    passport.serializeUser((user, done) => {
        done(null, user.id);
    });

    // 3. Deserialize User (Retrieve User Data from Session ID)
    passport.deserializeUser(async (id, done) => {
        try {
            const user = await User.findById(id);
            done(null, user);
        } catch (err) {
            done(err, null);
        }
    });
};