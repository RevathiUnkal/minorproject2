
import express from "express";
import LabTest from "../models/labTestModel.js";
const router = express.Router();

router.get("/all", async (req, res) => {
    try {
        const labTests = await LabTest.find();
        res.json(labTests);
    } catch (err) {
        console.error("Error fetching lab tests:", err);
        res.status(500).json({ error: "Something went wrong while fetching lab tests" });
    }
});

router.get("/", (req, res) => {
    res.json({ message: "Lab tests API is working!" });
});

router.post("/book", async (req, res) => {
  try {
    const { fullName, testType, address, date, contact } = req.body;

  
    if (!fullName || !testType || !address || !date || !contact) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const booking = new LabTest({
      fullName,
      testType,
      address,
      date,
      contact,
    });

    await booking.save();
    res.status(201).json({ message: "Booking saved successfully" });
  } catch (err) {
    console.error("Error booking lab test:", err);
    res.status(500).json({ error: "Something went wrong while booking" });
  }
});

export default router;
