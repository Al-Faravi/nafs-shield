const Log = require('../models/Log');

// Hard-hitting reminders
const reminders = [
    { type: 'Quran', text: "বলুন, আমার পালনকর্তা মন্দ কাজগুলোকে হারাম করেছেন, যা প্রকাশ্য এবং যা গোপন। (সূরা আল-আরাফ: ৩৩)" },
    { type: 'Death', text: "মৃত্যু যেকোনো সময় আসতে পারে। তুমি কি চাও আল্লাহ তোমাকে এই অবস্থায় পাকড়াও করুন?" },
    { type: 'Logic', text: "এই ৫ মিনিটের আনন্দ তোমার পরবর্তী ৫ দিনের মানসিক শান্তি কেড়ে নিবে। ভেবে দেখো!" },
    { type: 'Hope', text: "আল্লাহ তওবাকারীদের ভালোবাসেন। ফিরে এসো, এখনো সময় আছে।" }
];

exports.triggerSOS = async (req, res) => {
    try {
        // 🟢 Production: Get ID from logged-in user
        const userId = req.user.id;

        // Log the trigger for future analysis
        const newLog = new Log({
            user: userId,
            type: 'SOS_Trigger',
            reason: req.body.reason || 'Sudden Urge'
        });
        await newLog.save();

        // Send a random reminder
        const randomReminder = reminders[Math.floor(Math.random() * reminders.length)];
        res.status(200).json(randomReminder);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "SOS System Malfunction" });
    }
};