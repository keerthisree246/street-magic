const express = require("express");
const Inventory = require("../models/inventory");
const router = express.Router();

// Add daily purchase entry
router.post("/", async (req, res) => {
  try {
    const entry = new Inventory(req.body);
    await entry.save();
    res.status(201).json(entry);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all purchase records (daywise)
router.get("/", async (req, res) => {
  try {
    const entries = await Inventory.find().sort({ date: -1 }); // latest first
    res.json(entries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get purchases for a specific date
router.get("/:date", async (req, res) => {
  try {
    const date = new Date(req.params.date);
    const start = new Date(date.setHours(0, 0, 0, 0));
    const end = new Date(date.setHours(23, 59, 59, 999));

    const entry = await Inventory.find({
      date: { $gte: start, $lte: end },
    });

    res.json(entry);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
