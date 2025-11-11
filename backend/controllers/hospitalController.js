import Hospital from '../models/hospitalModel.js';
import axios from 'axios';

// Get hospitals in the same city
export const getHospitalsByCity = async (req, res) => {
  try {
    const { latitude, longitude } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({ message: 'Latitude and longitude are required' });
    }

    // First get the city from coordinates
    const geoResponse = await axios.get('https://nominatim.openstreetmap.org/reverse', {
      params: {
        format: 'json',
        lat: latitude,
        lon: longitude,
        zoom: 10,
        addressdetails: 1
      }
    });

    const address = geoResponse.data.address;
    const userCity = address.city || address.town || address.village || address.county || address.state || 'Unknown';

    // Find hospitals in the same city
    const hospitals = await Hospital.find({
      city: { $regex: new RegExp(userCity, 'i') } // Case-insensitive match
    });

    res.json({ hospitals, userCity });
  } catch (error) {
    console.error('Error fetching hospitals by city:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get hospitals near a location (legacy function)
export const getNearbyHospitals = async (req, res) => {
  try {
    const { latitude, longitude, maxDistance = 10000 } = req.query; // maxDistance in meters, default 10km

    if (!latitude || !longitude) {
      return res.status(400).json({ message: 'Latitude and longitude are required' });
    }

    const hospitals = await Hospital.find({
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [parseFloat(longitude), parseFloat(latitude)]
          },
          $maxDistance: parseInt(maxDistance)
        }
      }
    });

    res.json(hospitals);
  } catch (error) {
    console.error('Error fetching nearby hospitals:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
