const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    type: { 
        type: String, 
        enum: ['Relapse', 'SOS_Trigger'], 
        required: true 
    },
    reason: { 
        type: String, 
        default: 'Unknown' 
    },
    timestamp: { 
        type: Date, 
        default: Date.now 
    }
});

module.exports = mongoose.model('Log', logSchema);