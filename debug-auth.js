const axios = require('axios');

async function debugAuth() {
  try {
    console.log('Testing authentication endpoints...');

    // Test signup first
    console.log('\n1. Testing signup...');
    const signupResponse = await axios.post('http://localhost:5001/api/auth/signup', {
      firstName: 'Debug',
      lastName: 'User',
      email: 'debug@example.com',
      password: 'password123'
    });
    console.log('Signup successful:', signupResponse.data);

    // Test login
    console.log('\n2. Testing login...');
    const loginResponse = await axios.post('http://localhost:5001/api/auth/login', {
      email: 'debug@example.com',
      password: 'password123'
    });
    console.log('Login successful:', loginResponse.data);

    // Test login with wrong password
    console.log('\n3. Testing login with wrong password...');
    try {
      const wrongPasswordResponse = await axios.post('http://localhost:5001/api/auth/login', {
        email: 'debug@example.com',
        password: 'wrongpassword'
      });
      console.log('Wrong password login successful (unexpected):', wrongPasswordResponse.data);
    } catch (error) {
      console.log('Wrong password login failed as expected:', error.response?.data?.message);
    }

  } catch (error) {
    console.error('Auth test failed:', error.response ? error.response.data : error.message);
    console.error('Full error:', error);
  }
}

debugAuth();
