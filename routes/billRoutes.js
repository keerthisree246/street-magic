const express = require("express");
const Bill = require("../models/bill");
const router = express.Router();

let billCounter = 1; // you can improve by fetching max from DB

// Save bill
// Save bill
router.post("/", async (req, res) => {
  try {
    const billData = { ...req.body, billNo: billCounter++ };

    const bill = new Bill(billData);
    await bill.save();

    // Clear the table’s temporary order if exists
    if (bill.tableNumber) {
      const Order = require("../models/Order");
      await Order.findOneAndDelete({ tableNumber: bill.tableNumber });
    }

    res.status(201).json(bill);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// Get all bills
router.get("/", async (req, res) => {
  const bills = await Bill.find().sort({ createdAt: -1 });
  res.json(bills);
});

module.exports = router;
