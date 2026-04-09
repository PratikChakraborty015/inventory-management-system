const express = require("express");
const router = express.Router();
const driver = require("../db/neo4j");

// Link product and manufacturer
router.post("/link", async (req, res) => {
    const { product, manufacturer } = req.body;

    const session = driver.session();

    await session.run(
        `
        MERGE (p:Product {name: $product})
        MERGE (m:Manufacturer {name: $manufacturer})
        MERGE (p)-[:MADE_BY]->(m)
        `,
        { product, manufacturer }
    );

    await session.close();
    res.json({ msg: "Linked successfully" });
});

// Get manufacturer of a product
router.get("/:product", async (req, res) => {
    const session = driver.session();

    const result = await session.run(
        `
        MATCH (p:Product {name: $product})-[:MADE_BY]->(m)
        RETURN m.name AS manufacturer
        `,
        { product: req.params.product }
    );

    await session.close();

    res.json(result.records.map(r => r.get("manufacturer")));
});

module.exports = router;