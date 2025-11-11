import mongoose from "mongoose";

const hospitalSchema = new mongoose.Schema({
    name: { type: String, required: true },
    address: { type: String, required: true },
    phone: { type: String },
    email: { type: String },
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
    specialties: [{ type: String }], // e.g., ['Cardiology', 'Neurology']
    rating: { type: Number, min: 0, max: 5 }
});

// Create geospatial index on location
hospitalSchema.index({ location: '2dsphere' });

const Hospital = mongoose.model("Hospital", hospitalSchema);
export default Hospital;
