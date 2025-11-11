// server.js
import dotenv from "dotenv";
dotenv.config();

// Avoid logging sensitive environment variables in production
// Avoid logging sensitive environment variables in production
// Avoid logging sensitive environment variables in production
// Avoid logging sensitive environment variables in production

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

// Initialize app
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Serve static files from uploads directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// MongoDB Connection
const mongoURI = process.env.MONGO_URI || "mongodb://localhost:27017/heart-health-predictor";

mongoose
  .connect(mongoURI)
  .then(() => { if (process.env.NODE_ENV !== 'test') console.log("✅ MongoDB connected successfully"); })
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Example route for testing
app.get("/", (req, res) => {
  res.send("🚀 Heart Health API is running");
});

// Import routes
import authRoutes from "./routes/authRoutes.js";
import doctorRoutes from "./routes/doctorRoutes.js";
import hospitalRoutes from "./routes/hospitalRoutes.js";
import emergencyRoutes from "./routes/emergencyRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import dietRoutes from "./routes/dietRoutes.js";
import labRoutes from "./routes/labRoutes.js";
import predictionRoutes from "./routes/predictionRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

// Mount routes
app.use("/api/auth", authRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/hospitals", hospitalRoutes);
app.use("/api/emergency", emergencyRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/diet", dietRoutes);
app.use("/api/lab", labRoutes);
app.use("/api/predictions", predictionRoutes);
app.use("/api/orders", orderRoutes);

// Fallback for unknown routes
app.use("*", (req, res) => {
  res.status(404).json({ message: "API route not found" });
});

// Start Server
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  if (process.env.NODE_ENV !== 'test') {
    console.log(
      `✅ Server running on port ${PORT} in ${process.env.NODE_ENV || "development"} mode`
    );
  }
});
