import mongoose from 'mongoose';
import User from './models/userModel.js';

const findUser = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/heart-health-predictor');
    console.log('Connected to MongoDB');

    const user = await User.findOne({ email: 'abcd@gmail.com' });
    console.log('User found:', user ? {
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      password: user.password ? 'hashed' : 'none'
    } : 'Not found');

    await mongoose.connection.close();
    console.log('Connection closed');
  } catch (error) {
    console.error('Error:', error);
  }
};

findUser();
