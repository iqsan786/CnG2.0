const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express(); // ✅ CREATE APP FIRST

// Middleware
app.use(cors());
app.use(express.json());

// Health check (SAFE)
app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

// Connect DB
connectDB();

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/payment", require("./routes/payment"));
app.use("/api/payment/webhook", require("./routes/webhook"));
app.use("/api/user", require("./routes/user"));

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
