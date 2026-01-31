const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Prevent Mongoose 7 warning about strictQuery
        mongoose.set('strictQuery', false);

        const conn = await mongoose.connect(process.env.MONGO_URI);
        
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`❌ Database Connection Error: ${error.message}`);
        // Stop server if DB fails
        process.exit(1);
    }
};

module.exports = connectDB;