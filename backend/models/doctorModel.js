import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
    name: { type: String, required: true },
    specialty: { type: String, required: true },
    contact: { type: String, required: true },
    experience: { type: Number, required: true },
    location: {
        type: {
            type: String,
            enum: ['Point'],
            required: true,
            default: 'Point'
        },
        coordinates: {
            type: [Number], // [longitude, latitude]
            required: true
        }
    },
    city: { type: String, required: true },
    hospital: { type: String },
    phone: { type: String },
    email: { type: String }
});

// Create geospatial index on location
doctorSchema.index({ location: '2dsphere' });

const Doctor = mongoose.model("Doctor", doctorSchema);
export default Doctor;
