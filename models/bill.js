const mongoose = require("mongoose");

const billSchema = new mongoose.Schema({
  billNo: { type: Number, required: true },
  tableNumber: { type: String },
  orderType: { type: String },
  customerNumber: { type: String },
  items: [
    {
      name: String,
      price: Number,
      quantity: Number,
      totalPrice: Number
    }
  ],
  totalAmount: Number,
  paymentAmount: Number,
  change: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Bill", billSchema);
