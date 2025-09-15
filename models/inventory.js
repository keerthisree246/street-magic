// models/inventory.js
const mongoose = require("mongoose");

const inventorySchema = new mongoose.Schema({
  date: { type: Date, required: true, default: Date.now }, // purchase date
  items: [
    {
      name: { type: String, required: true },  // "maida"
      quantity: { type: Number, required: true }, // e.g. 20
      unit: { type: String, required: true },  // "kg", "litre", "dozen"
      price: { type: Number, required: true }, // total purchase cost for that qty
    },
  ],
});

module.exports = mongoose.model("Inventory", inventorySchema);
