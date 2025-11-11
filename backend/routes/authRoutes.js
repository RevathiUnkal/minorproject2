import express from "express";
import User from "../models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import cors from "cors";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

const router = express.Router();

// Enable CORS for these routes
router.use(cors());

// Configure multer for file uploads
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads"));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error("Only image files are allowed!"));
    }
  },
});

// POST /api/auth/signup
router.post("/signup", async (req, res) => {
  try {
    const { firstName, lastName, email, password, confirmPassword } = req.body || {};

    // Normalize inputs
    const normFirstName = (firstName || "").toString().trim();
    const normLastName = (lastName || "").toString().trim();
    const normEmail = (email || "").toString().trim().toLowerCase();
    const normPassword = (password || "").toString();
    const normConfirm =
      typeof confirmPassword !== "undefined"
        ? (confirmPassword || "").toString()
        : undefined;

    // Validate required fields
    if (!normFirstName || !normLastName || !normEmail || !normPassword) {
      return res
        .status(400)
        .json({ message: "firstName, lastName, email, and password are required" });
    }

    // Optional confirm password check
    if (typeof normConfirm !== "undefined" && normPassword !== normConfirm) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    // Check if the user already exists (emails are stored lowercased)
    const existing = await User.findOne({ email: normEmail });
    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password and save
    const hashedPassword = await bcrypt.hash(normPassword, 10);
    const user = new User({
      firstName: normFirstName,
      lastName: normLastName,
      email: normEmail,
      password: hashedPassword,
    });
    await user.save();

    // Issue JWT
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    return res.status(201).json({
      token,
      name: `${user.firstName} ${user.lastName}`,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        gender: user.gender,
        address: user.address,
        age: user.age,
      }
    });
  } catch (error) {
    if (error && error.code === 11000) {
      return res.status(400).json({ message: "User already exists" });
    }
    console.error("Signup error:", error);
    return res
      .status(500)
      .json({ message: "Server error", error: error?.message || String(error) });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};

    // Normalize inputs
    const normEmail = (email || "").toString().trim().toLowerCase();
    const normPassword = (password || "").toString();

    // Validate required fields
    if (!normEmail || !normPassword) {
      console.log("Login attempt failed: Missing email or password");
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    // Check if JWT_SECRET is configured
    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET not configured");
      return res.status(500).json({ message: "Server configuration error" });
    }

    // Find user by normalized email
    console.log(`Login attempt for email: ${normEmail}`);
    const user = await User.findOne({ email: normEmail });
    if (!user) {
      console.log(`User not found: ${normEmail}`);
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Compare password
    console.log(`Comparing password for user: ${user.firstName} ${user.lastName}`);
    const isMatch = await bcrypt.compare(normPassword, user.password);
    if (!isMatch) {
      console.log(`Password mismatch for user: ${user.firstName} ${user.lastName}`);
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Issue JWT
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    console.log(`Login successful for user: ${user.firstName} ${user.lastName}`);
    return res.status(200).json({
      token,
      name: `${user.firstName} ${user.lastName}`,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        gender: user.gender,
        address: user.address,
        age: user.age,
      }
    });
  } catch (error) {
    console.error("Login error:", error);
    return res
      .status(500)
      .json({ message: "Server error", error: error?.message || String(error) });
  }
});

// PUT /api/auth/profile
router.put("/profile", async (req, res) => {
  try {
    const { id } = req.body;
    const { firstName, lastName, gender, address, age } = req.body;

    if (!id) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Update user profile fields
    if (firstName !== undefined) user.firstName = firstName;
    if (lastName !== undefined) user.lastName = lastName;
    if (gender !== undefined) user.gender = gender;
    if (address !== undefined) user.address = address;
    if (age !== undefined) user.age = age;

    await user.save();

    return res.status(200).json({
      message: "Profile updated successfully",
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        gender: user.gender,
        address: user.address,
        age: user.age,
        profilePicture: user.profilePicture,
      }
    });
  } catch (error) {
    console.error("Profile update error:", error);
    return res
      .status(500)
      .json({ message: "Server error", error: error?.message || String(error) });
  }
});

// POST /api/auth/upload-profile-picture
router.post("/upload-profile-picture", upload.single("profilePicture"), async (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Save the file path to the user profile
    user.profilePicture = `/uploads/${req.file.filename}`;
    await user.save();

    return res.status(200).json({
      message: "Profile picture uploaded successfully",
      profilePicture: user.profilePicture,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        gender: user.gender,
        address: user.address,
        age: user.age,
        profilePicture: user.profilePicture,
      }
    });
  } catch (error) {
    console.error("Profile picture upload error:", error);
    return res
      .status(500)
      .json({ message: "Server error", error: error?.message || String(error) });
  }
});

export default router;
