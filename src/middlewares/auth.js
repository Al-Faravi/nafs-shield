module.exports = {
    // 1. Gatekeeper: Stops unauthenticated users from seeing the Dashboard
    ensureAuthenticated: function(req, res, next) {
        if (req.isAuthenticated()) {
            return next();
        }
        // If not logged in, kick them back to login
        res.redirect('/auth/login');
    },

    // 2. Redirector: Stops logged-in users from seeing Login/Register pages
    // (Use this in your authRoutes.js for GET /login and GET /register)
    ensureGuest: function(req, res, next) {
        if (req.isAuthenticated()) {
            return res.redirect('/');
        }
        return next();
    }
};