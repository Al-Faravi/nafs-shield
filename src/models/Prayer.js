const mongoose = require('mongoose');

// Helper for repetitive fields
const prayerStatus = {
    status: { 
        type: String, 
        enum: ['Missed', 'Late', 'Jamaat', 'Alone'], 
        default: 'Missed' 
    }
};

const prayerSchema = new mongoose.Schema({
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    date: { 
        type: String, 
        required: true 
    }, // Format: YYYY-MM-DD
    prayers: {
        fajr: prayerStatus,
        dhuhr: prayerStatus,
        asr: prayerStatus,
        maghrib: prayerStatus,
        isha: prayerStatus
    }
});

// ⚡ PERFORMANCE INDEX: 
// Ensures searching by User + Date is super fast
// and prevents 2 records for the same day.
prayerSchema.index({ user: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Prayer', prayerSchema);