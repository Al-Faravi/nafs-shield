const Prayer = require('../models/Prayer');

// 1. Update Daily Prayer (Create or Update)
exports.updatePrayer = async (req, res) => {
    try {
        const { date, prayerName, status } = req.body;
        
        // 🟢 Production: Get ID from logged-in user
        const userId = req.user.id; 

        let dayRecord = await Prayer.findOne({ user: userId, date: date });

        if (dayRecord) {
            // Update existing record
            dayRecord.prayers[prayerName].status = status;
        } else {
            // Create new record for today
            dayRecord = new Prayer({
                user: userId,
                date: date,
                prayers: { [prayerName]: { status: status } }
            });
        }

        await dayRecord.save();
        res.status(200).json({ message: "Prayer updated successfully", data: dayRecord });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to update prayer" });
    }
};

// 2. Get Heatmap Data (Last 1 Year)
exports.getHeatmapData = async (req, res) => {
    try {
        // 🟢 Production: Get ID from logged-in user
        const userId = req.user.id;

        const prayers = await Prayer.find({ user: userId })
            .sort({ date: 1 }) // Sort Oldest to Newest
            .select('date prayers -_id'); // Select only necessary fields

        // Format data for Frontend Heatmap
        const heatmapData = prayers.map(record => {
            return {
                date: record.date,
                fajr: record.prayers.fajr.status,
                dhuhr: record.prayers.dhuhr.status,
                asr: record.prayers.asr.status,
                maghrib: record.prayers.maghrib.status,
                isha: record.prayers.isha.status,
            };
        });

        res.status(200).json(heatmapData);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to load heatmap data" });
    }
};

// 3. Get History (Optional - for list view)
exports.getPrayerHistory = async (req, res) => {
    try {
        const userId = req.user.id;
        const history = await Prayer.find({ user: userId })
            .sort({ date: -1 })
            .limit(30);
        
        res.status(200).json(history);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};