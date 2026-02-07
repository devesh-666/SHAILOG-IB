const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// 🔗 MongoDB connection (Docker container name)
mongoose
  .connect("mongodb://wp-mongo:27017/wordpress_logs")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("Mongo error:", err));

// Schema
const LogSchema = new mongoose.Schema({
  user: String,
  action: String,
  page: String,
  time: { type: Date, default: Date.now }
});

const Log = mongoose.model("Log", LogSchema);

// Route
app.post("/log", async (req, res) => {
  try {
    await Log.create(req.body);
    res.json({ status: "saved" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "failed" });
  }
});

app.listen(3000, () => {
  console.log("Starting server...");
  console.log("Server running on port 3000");
});
