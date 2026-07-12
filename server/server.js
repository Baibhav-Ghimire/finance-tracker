
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

// 1. Load environment variables from .env
dotenv.config();

// 2. Connect to MongoDB
connectDB();

const app = express();

// 3. Middleware
app.use(cors()); // Allows frontend to talk to backend
app.use(express.json()); // Allows server to read JSON data

// 4. Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/expenses', require('./routes/expenseRoutes'));

// 4. Test Route
app.get("/", (req, res) => {
  res.send("Finance Tracker API is running...");
});
// 5. Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});