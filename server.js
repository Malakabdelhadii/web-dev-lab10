require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const postsRouter = require("./routes/posts");

const app = express();

app.use(cors());
app.use(express.json());

// Application-level middleware: logs every request
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Mount the router
app.use("/posts", postsRouter);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error(err));

//app.listen(3000, () => {
 // console.log("Server running on http://localhost:3000");
//});
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://localhost:${PORT}`);
});