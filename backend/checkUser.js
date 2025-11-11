import mongoose from "mongoose";
import User from "./models/userModel.js";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI || "mongodb://localhost:27017/heart-health-predictor";
    await mongoose.connect(uri);
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    process.exit(1);
  }
};

const checkUser = async () => {
  await connectDB();
  const user = await User.findOne({ email: "test@example.com" });
  console.log("User found:", user);
  if (user) {
    const isMatch = await bcrypt.compare("testpassword", user.password);
    console.log("Password match:", isMatch);
  }
  await mongoose.connection.close();
};

checkUser();
