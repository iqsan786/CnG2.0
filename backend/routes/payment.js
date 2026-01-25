const Razorpay = require("razorpay");
const crypto = require("crypto");
const router = require("express").Router();
const Order = require("../models/order");
const sendMail = require("../utils/sendmail");
const { customerTemplate, adminTemplate } = require("../utils/emailTemplate");

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Create order
router.post("/create-order", async (req, res) => {
  const { amount } = req.body;

  const order = await razorpay.orders.create({
    amount: amount * 100,
    currency: "INR",
    receipt: "receipt_" + Date.now(),
  });

  res.json(order);
});

// Verify payment
router.post("/verify-payment", async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    amount,
    customer,
    items,
  } = req.body;

  const body = razorpay_order_id + "|" + razorpay_payment_id;

  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest("hex");

  if (expectedSignature !== razorpay_signature) {
    return res.status(400).json({ success: false });
  }

  // ✅ Save order
  const order = await Order.create({
    razorpayOrderId: razorpay_order_id,
    razorpayPaymentId: razorpay_payment_id,
    amount,
    customer,
    items,
    status: "paid",
  });
  console.log(
    "🧾 SAVED ORDER CUSTOMIZATIONS:",
    JSON.stringify(order.items[0].customizations, null, 2),
  );

  // 📧 Send customer email
  await sendMail({
    to: customer.email,
    subject: "Your Gilded Glow Order is Confirmed ✨",
    html: customerTemplate(order),
  });

  // 📧 Send admin email
  await sendMail({
    to: process.env.ADMIN_EMAIL,
    subject: "New Order Received – Gilded Glow",
    html: adminTemplate(order),
  });

  res.json({ success: true });
});

module.exports = router;
