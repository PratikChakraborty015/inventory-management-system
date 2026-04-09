const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: String,
    quantity: Number,
    manufacturer: String
});

module.exports = mongoose.model("Product", productSchema);