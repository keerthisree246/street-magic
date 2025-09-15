// routes/tableRoutes.js
const express = require("express");
const router = express.Router();
const Table = require("../models/tables");
const Bill = require("../models/bill");

// Get all active tables
router.get("/", async (req, res) => {
  try {
    const tables = await Table.find();
    res.json(tables);
  } catch (err) {
    res.status(500).json({ error: "Error fetching tables" });
  }
});

// Add items to a table
router.post("/add", async (req, res) => {
  try {
    const { tableNumber, items } = req.body;
    let table = await Table.findOne({ tableNumber });

    if (!table) {
      table = new Table({ tableNumber, items, totalAmount: 0 });
    } else {
      table.items.push(...items);
    }

    table.totalAmount = table.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    await table.save();

    res.json(table);
  } catch (err) {
    res.status(500).json({ error: "Error adding table order" });
  }
});

// Generate bill from table
router.post("/:id/generateBill", async (req, res) => {
  try {
    const table = await Table.findById(req.params.id);
    if (!table) return res.status(404).json({ error: "Table not found" });

    const bill = new Bill({
      tableNumber: table.tableNumber,
      items: table.items,
      totalAmount: table.totalAmount,
    });

    await bill.save();
    await Table.findByIdAndDelete(req.params.id);

    res.json(bill);
  } catch (err) {
    res.status(500).json({ error: "Error generating bill" });
  }
});

module.exports = router;
