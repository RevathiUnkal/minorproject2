import axios from 'axios';

const baseURL = 'http://localhost:5001/api/diet';

async function testDiet() {
  try {
    console.log('Testing diet plan generation...');
    const response = await axios.post(`${baseURL}/diet-plan`, {
      age: 30,
      weight: 70,
      conditions: 'none',
      activityLevel: 'medium'
    });
    console.log('Success:', response.status, response.data);
  } catch (error) {
    console.log('Error:', error.response ? error.response.status : error.message, error.response ? error.response.data : '');
  }
}

testDiet();
