const RateLimiter = require("../models/RateLimiter");

const LIMIT = 100;
const WINDOW = 60 * 1000; // 1 minute

module.exports = async (req, res, next) => {
    const ip = req.ip;

    let record = await RateLimiter.findOne({ ip });

    if (!record) {
        await RateLimiter.create({
            ip,
            count: 1,
            timestamp: new Date()
        });
        return next();
    }

    const diff = Date.now() - record.timestamp;

    if (diff < WINDOW) {
        if (record.count >= LIMIT) {
            return res.status(429).json({ msg: "Too many requests" });
        }
        record.count += 1;
    } else {
        record.count = 1;
        record.timestamp = new Date();
    }

    await record.save();
    next();
};