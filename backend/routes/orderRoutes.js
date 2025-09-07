import express from "express";
import Order from "../models/Order.js";
import User from "../models/User.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// ✅ Create order
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { items, totalPrice, paymentMethod } = req.body;

    // fetch user details
    const user = await User.findById(req.user.id || req.user._id).select("name email");
    if (!user) return res.status(404).json({ error: "User not found" });

    // make sure items are formatted correctly
    const formattedItems = items.map((item) => ({
      name: item.name,
      price: item.price,
      quantity: item.quantity || 1,
    }));

    const order = new Order({
      user: {
        id: user._id,
        name: user.name,
      },
      items: formattedItems,
      totalPrice,
      paymentMethod,
    });

    await order.save();
    res.json({ message: "Order placed successfully", order });
  } catch (err) {
    console.error("Order creation error:", err);
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get all orders for logged in user
router.get("/", authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({ "user.id": req.user.id || req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error("Fetch orders error:", err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
