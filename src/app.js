require('dotenv').config();
const express = require('express');
const path = require('path');
const session = require('express-session');
const passport = require('passport');
const connectDB = require('./config/db');

// 1. Initialize App
const app = express();

// 2. Connect to Database
connectDB();

// 3. Passport Config
require('./config/passport')(passport);

// --- ESSENTIAL MIDDLEWARES ---
// Body parsers (Must be before routes)
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Static Folder (CSS/JS)
app.use(express.static(path.join(__dirname, '../public')));

// View Engine Setup (EJS)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// --- AUTHENTICATION MIDDLEWARES ---
// Express Session
app.use(session({
    secret: process.env.SESSION_SECRET || 'secret_key_nafs_shield',
    resave: true,
    saveUninitialized: true
}));

// Passport Middleware (Must be after session)
app.use(passport.initialize());
app.use(passport.session());

// Global Variables (Allows accessing 'user' in all EJS files)
app.use((req, res, next) => {
    res.locals.user = req.user || null;
    next();
});

// --- ROUTES ---

// 1. Auth Routes (Login/Register)
app.use('/auth', require('./routes/authRoutes'));

// 2. API Routes (Protected Data Operations)
app.use('/api/prayers', require('./routes/prayerRoutes'));
app.use('/api/sos', require('./routes/sosRoutes'));
app.use('/api/user', require('./routes/userRoutes'));

// 3. Page Routes (Frontend Views)
const { ensureAuthenticated } = require('./middlewares/auth');

// Dashboard (Protected)
app.get('/', ensureAuthenticated, (req, res) => {
    res.render('dashboard', { 
        title: 'NafsShield - Command Center',
        user: req.user 
    });
});

// SOS Page (Protected)
app.get('/sos', ensureAuthenticated, (req, res) => {
    res.render('sos-mode', { 
        title: 'SOS - Emergency Protocol' 
    });
});

// --- SERVER START ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});