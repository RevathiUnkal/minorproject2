import mongoose from "mongoose";

const labTestSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    testType: { type: String, required: true },
    address: { type: String, required: true },
    date: { type: Date, required: true },
    contact: { type: String, required: true }
});

const LabTest = mongoose.model("LabTest", labTestSchema);
export default LabTest;
