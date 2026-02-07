const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔗 MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/wp_analytics")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const LogSchema = new mongoose.Schema({
  user: String,
  action: String,
  page: String,
  time: { type: Date, default: Date.now }
});

const Log = mongoose.model("Log", LogSchema);

// API endpoint
app.post("/log", async (req, res) => {
  await Log.create(req.body);
  res.json({ status: "saved in mongodb" });
});

app.listen(3000, () =>
  console.log("API running on http://localhost:3000")
);
