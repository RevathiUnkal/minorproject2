import express from "express";
import Doctor from "../models/doctorModel.js";
import { getNearbyCardiologists, getCardiologistsByCity, getCityFromCoordinates } from "../controllers/doctorController.js";

const router = express.Router();


router.post("/add", async (req, res) => {
    try {
        const doctor = new Doctor(req.body);
        await doctor.save();
        res.status(201).json(doctor);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


router.get("/", async (req, res) => {
    try {
        const doctors = await Doctor.find();
        res.json(doctors);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/nearby-cardiologists", getNearbyCardiologists);
router.get("/city-cardiologists", getCardiologistsByCity);
router.get("/get-city", getCityFromCoordinates);

export default router;
