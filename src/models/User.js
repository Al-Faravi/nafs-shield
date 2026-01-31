const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true 
    },
    email: { 
        type: String, 
        unique: true, 
        required: true,
        trim: true,
        lowercase: true
    },
    password: { 
        type: String, 
        required: true 
    },
    // Tracking Stats
    currentStreak: { 
        type: Number, 
        default: 0 
    },
    maxStreak: { 
        type: Number, 
        default: 0 
    },
    lastRelapseDate: { 
        type: Date, 
        default: null 
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);