const mongoose = require("mongoose");

const connectDB = async () => {
  const primaryUri = process.env.MONGO_URI;
  const fallbackUri = "mongodb://127.0.0.1:27017/financetracker";

  try {
    if (!primaryUri) {
      throw new Error("No primary MONGO_URI specified in environment");
    }
    await mongoose.connect(primaryUri);
    console.log("✅ Primary MongoDB Connected (Atlas)...");
  } catch (error) {
    console.warn("⚠️ Primary Database Connection Failed:", error.message);
    console.log("🔄 Attempting fallback to local MongoDB...");
    try {
      await mongoose.connect(fallbackUri);
      console.log("✅ Fallback MongoDB Connected (Local)...");
    } catch (fallbackError) {
      console.error("❌ Local Fallback Connection Also Failed:", fallbackError.message);
      process.exit(1);
    }
  }
};

module.exports = connectDB;