const express = require("express");
const cors = require("cors");
const postsRouter = require("./routes/posts");

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.use("/posts", postsRouter);

app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
});

module.exports = app;