const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// Add product
router.post("/add", async (req, res) => {
    const product = new Product(req.body);
    await product.save();
    res.json(product);
});

// Get all products
router.get("/", async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

module.exports = router;

// Update quantity
router.put("/update/:id", async (req, res) => {
    const updated = await Product.findByIdAndUpdate(
        req.params.id,
        { quantity: req.body.quantity },
        { new: true }
    );
    res.json(updated);
});

// Delete product
router.delete("/delete/:id", async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ msg: "Product deleted" });
});