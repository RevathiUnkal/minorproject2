import mongoose from 'mongoose';
import User from './models/userModel.js';

const checkUsers = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/heart-health-predictor');
    console.log('Connected to MongoDB');

    const users = await User.find({});
    console.log('Users in database:');
    users.forEach(user => {
      console.log(`- ${user.firstName} ${user.lastName}: ${user.email}`);
    });

    await mongoose.connection.close();
    console.log('Connection closed');
  } catch (error) {
    console.error('Error:', error);
  }
};

checkUsers();
