import mongoose from "mongoose";
import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// Connect to MongoDB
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

// Add sample user
const addSampleUser = async () => {
  try {
    await connectDB();

    // Check if user already exists
    const existingUser = await User.findOne({ email: "test@example.com" });
    if (existingUser) {
      console.log("ℹ️  Sample user already exists");
      return;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash("testpassword", 10);

    // Create sample user
    const sampleUser = new User({
      firstName: "Test",
      lastName: "User",
      email: "test@example.com",
      password: hashedPassword,
    });

    await sampleUser.save();
    console.log("✅ Sample user created successfully");
    console.log("📧 Email: test@example.com");
    console.log("🔑 Password: testpassword");
  } catch (error) {
    console.error("❌ Error creating sample user:", error);
  } finally {
    await mongoose.connection.close();
    console.log("🔌 Database connection closed");
  }
};

// Run the script
addSampleUser();
