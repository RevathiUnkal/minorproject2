import Doctor from '../models/doctorModel.js';
import axios from 'axios';

// Get city name from coordinates using reverse geocoding
export const getCityFromCoordinates = async (req, res) => {
  try {
    const { latitude, longitude } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({ message: 'Latitude and longitude are required' });
    }

    // Use Nominatim API for reverse geocoding (free, no API key required)
    const response = await axios.get('https://nominatim.openstreetmap.org/reverse', {
      params: {
        format: 'json',
        lat: latitude,
        lon: longitude,
        zoom: 10,
        addressdetails: 1
      }
    });

    const address = response.data.address;
    const city = address.city || address.town || address.village || address.county || address.state || 'Unknown';

    res.json({ city });
  } catch (error) {
    console.error('Error getting city from coordinates:', error);
    res.status(500).json({ message: 'Error fetching location data' });
  }
};

// Get cardiologist doctors in the same city
export const getCardiologistsByCity = async (req, res) => {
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
    let userCity = address.city || address.town || address.village || address.county || address.state || 'Unknown';

    // Clean city name (remove prefixes like "City of")
    userCity = userCity.replace(/^City of /i, '').trim();

    // Find doctors in the same city
    const doctors = await Doctor.find({
      specialty: { $regex: /cardiologist/i },
      city: { $regex: new RegExp(userCity, 'i') } // Case-insensitive match
    });

    res.json({ doctors, userCity });
  } catch (error) {
    console.error('Error fetching cardiologists by city:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get cardiologist doctors near a location (legacy function)
export const getNearbyCardiologists = async (req, res) => {
  try {
    const { latitude, longitude, maxDistance = 100000 } = req.query; // increased maxDistance to 100 km

    if (!latitude || !longitude) {
      return res.status(400).json({ message: 'Latitude and longitude are required' });
    }

    const doctors = await Doctor.find({
      specialty: { $regex: /cardiologist/i },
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

    res.json(doctors);
  } catch (error) {
    console.error('Error fetching nearby cardiologists:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
