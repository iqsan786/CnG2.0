const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
connectDB();

const paymentRoutes = require("./routes/payment");

const app = express();
app.use(cors());
app.use(express.json());
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);
const webhookRoutes = require("./routes/webhook");
app.use("/api/payment/webhook", webhookRoutes);

app.use("/api/payment", paymentRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
