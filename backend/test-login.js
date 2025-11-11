import axios from 'axios';

const baseURL = 'http://localhost:5001/api/auth';

async function testLogin() {
  try {
    console.log('Testing successful login...');
    const response = await axios.post(`${baseURL}/login`, {
      email: 'test@example.com',
      password: 'testpassword'
    });
    console.log('Success:', response.status, response.data);
  } catch (error) {
    console.log('Error:', error.response ? error.response.status : error.message, error.response ? error.response.data : '');
  }

  try {
    console.log('\nTesting invalid email...');
    const response = await axios.post(`${baseURL}/login`, {
      email: 'invalid@example.com',
      password: 'testpassword'
    });
    console.log('Success:', response.status, response.data);
  } catch (error) {
    console.log('Error:', error.response ? error.response.status : error.message, error.response ? error.response.data : '');
  }

  try {
    console.log('\nTesting invalid password...');
    const response = await axios.post(`${baseURL}/login`, {
      email: 'test@example.com',
      password: 'wrongpassword'
    });
    console.log('Success:', response.status, response.data);
  } catch (error) {
    console.log('Error:', error.response ? error.response.status : error.message, error.response ? error.response.data : '');
  }

  try {
    console.log('\nTesting missing fields...');
    const response = await axios.post(`${baseURL}/login`, {});
    console.log('Success:', response.status, response.data);
  } catch (error) {
    console.log('Error:', error.response ? error.response.status : error.message, error.response ? error.response.data : '');
  }
}

testLogin();
