import express from "express";
import Hospital from "../models/hospitalModel.js";
import { getNearbyHospitals, getHospitalsByCity } from "../controllers/hospitalController.js";

const router = express.Router();

router.post("/add", async (req, res) => {
    try {
        const hospital = new Hospital(req.body);
        await hospital.save();
        res.status(201).json(hospital);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/", async (req, res) => {
    try {
        const hospitals = await Hospital.find();
        res.json(hospitals);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/nearby-hospitals", getNearbyHospitals);
router.get("/city-hospitals", getHospitalsByCity);

export default router;
