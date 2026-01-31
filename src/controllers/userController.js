const User = require('../models/User');
const Log = require('../models/Log');

exports.updateStreak = async (req, res) => {
    try {
        // 🟢 Production: Get ID from logged-in user
        const userId = req.user.id;
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        // Logic: Relapse vs Increment
        if (req.body.action === 'relapse') {
            // 1. Reset Streak
            user.currentStreak = 0;
            user.lastRelapseDate = new Date();
            
            // 2. Log the failure reason
            const relapseLog = new Log({
                user: userId,
                type: 'Relapse',
                reason: req.body.reason || 'Unknown'
            });
            await relapseLog.save();

        } else {
            // 3. Increment Streak (Manual or Cron)
            user.currentStreak += 1;
            
            // Update Personal Best
            if (user.currentStreak > user.maxStreak) {
                user.maxStreak = user.currentStreak;
            }
        }

        await user.save();
        res.status(200).json({ 
            currentStreak: user.currentStreak, 
            maxStreak: user.maxStreak 
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to update streak" });
    }
};