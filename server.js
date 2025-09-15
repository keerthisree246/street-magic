const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

// Load env
dotenv.config({ path: "./config.env" });

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch((err) => console.error("❌ MongoDB connection error:", err));


// Routes
app.use("/api/menu", require("./routes/menuRoutes"));
app.use("/api/bills", require("./routes/billRoutes"));
app.use("/api/orders",require("./routes/ordersRoute"));
app.use("/api/tables", require("./routes/tableRoutes"));
app.use("/api/inventory", require("./routes/inventoryRoutes"));


app.get("/", (req, res) => {
  res.send("🍴 Street Magic Backend is Running 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
