const express = require("express");
const router = express.Router();
const User = require("../models/user");
const auth = require("../middleware/auth");

// Get current user's cart
router.get("/cart", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("cart");
    res.json({ cart: user?.cart || [] });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch cart" });
  }
});

// Save/replace current user's cart
router.post("/cart", auth, async (req, res) => {
  try {
    const { cart } = req.body;
    await User.findByIdAndUpdate(req.user.id, { cart }, { new: true });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: "Failed to save cart" });
  }
});

// Get wishlist
router.get("/wishlist", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("wishlist");
    res.json({ wishlist: user?.wishlist || [] });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch wishlist" });
  }
});

// Save/replace wishlist
router.post("/wishlist", auth, async (req, res) => {
  try {
    const { wishlist } = req.body;
    await User.findByIdAndUpdate(req.user.id, { wishlist }, { new: true });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: "Failed to save wishlist" });
  }
});

module.exports = router;
