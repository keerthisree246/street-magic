const mongoose = require("mongoose");

const menuSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, default: "General" },
  available: { type: Boolean, default: true },
  image: { type: String } 
});

module.exports = mongoose.model("Menu", menuSchema);
