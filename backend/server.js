require("./db/mongo");
const express = require("express");
const cors = require("cors");

const app = express();
const rateLimiter = require("./middleware/rateLimiter");
app.use(rateLimiter);
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
    res.send("Server is working");
});

app.listen(2100, () => {
    console.log("Server running on port 2100");
});

const productRoutes = require("./routes/productRoutes");
app.use("/products", productRoutes);

const driver = require("./db/neo4j");

(async () => {
    const session = driver.session();
    try {
        await session.run("RETURN 1");
        console.log("Neo4j connected");
    } catch (err) {
        console.log(err);
    } finally {
        await session.close();
    }
})();

const graphRoutes = require("./routes/Graphroutes");
app.use("/graph", graphRoutes);