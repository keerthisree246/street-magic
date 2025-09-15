const express = require("express");
const Menu = require("../models/menu");
const router = express.Router();

// Add new menu item
// POST menu item
router.post("/", async (req, res) => {
  try {
    const item = new Menu({
      name: req.body.name,
      price: req.body.price,
      category: req.body.category,
      image: req.body.image || null
    });
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// Get all menu items
router.get("/", async (req, res) => {
  const items = await Menu.find();
  res.json(items);
});

// Update menu item
router.put("/:id", async (req, res) => {
  try {
    const updated = await Menu.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
// Get single menu item by ID
router.get("/:id", async (req, res) => {
  try {
    const item = await Menu.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ error: "Item not found" });
    }
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// Delete menu item
router.delete("/:id", async (req, res) => {
  try {
    await Menu.findByIdAndDelete(req.params.id);
    res.json({ message: "Item deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
