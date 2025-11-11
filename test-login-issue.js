const axios = require('axios');

async function testAuth() {
  const uniqueEmail = `test${Date.now()}@example.com`;
  try {
    // First, register a test user
    console.log('Registering test user...');
    const registerResponse = await axios.post('http://localhost:5001/api/auth/signup', {
      firstName: 'Test',
      lastName: 'User',
      email: uniqueEmail,
      password: 'testpassword'
    });
    console.log('Registration successful:', registerResponse.data);

    // Then, login with the same credentials
    console.log('Logging in...');
    const loginResponse = await axios.post('http://localhost:5001/api/auth/login', {
      email: uniqueEmail,
      password: 'testpassword'
    });
    console.log('Login successful:', loginResponse.data);
  } catch (error) {
    console.error('Auth failed:', error.response ? error.response.data : error.message);
  }
}

testAuth();
