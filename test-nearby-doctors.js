const axios = require('axios');

async function testNearbyDoctors() {
  try {
    // Test nearby cardiologists with Hubballi coordinates
    const response = await axios.get('http://localhost:5001/api/doctors/nearby-cardiologists', {
      params: {
        latitude: 15.3647,
        longitude: 75.1239,
        maxDistance: 10000
      }
    });
    console.log('Nearby doctors response:', response.data);
  } catch (error) {
    console.error('Nearby doctors failed:', error.response ? error.response.data : error.message);
  }
}

testNearbyDoctors();
