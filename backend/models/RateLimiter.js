const mongoose = require("mongoose");

const rateSchema = new mongoose.Schema({
    ip: String,
    count: Number,
    timestamp: Date
});

module.exports = mongoose.model("RateLimiter", rateSchema);