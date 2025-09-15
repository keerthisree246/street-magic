const express = require("express");
const Order = require("../models/orders");
const Bill = require("../models/bill");
const router = express.Router();

// Save items for a table (before bill)
router.post("/", async (req, res) => {
  try {
    const { tableNumber, items } = req.body;

    // Check if order already exists for table
    let order = await Order.findOne({ tableNumber });

    if (order) {
      // Append new items
      order.items.push(...items);
      await order.save();
    } else {
      order = new Order({ tableNumber, items });
      await order.save();
    }

    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get order for a table
router.get("/:tableNumber", async (req, res) => {
  try {
    const order = await Order.findOne({ tableNumber: req.params.tableNumber });
    if (!order) return res.status(404).json({ message: "No order found" });
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Clear table order after bill generated
router.delete("/:tableNumber", async (req, res) => {
  try {
    await Order.findOneAndDelete({ tableNumber: req.params.tableNumber });
    res.json({ message: "Table cleared" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
