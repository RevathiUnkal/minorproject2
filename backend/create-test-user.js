import mongoose from 'mongoose';
import User from './models/userModel.js';
import bcrypt from 'bcryptjs';

const createTestUser = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/heart-health-predictor');
    console.log('Connected to MongoDB');

    const existingUser = await User.findOne({ email: 'abcd@gmail.com' });
    if (existingUser) {
      console.log('User already exists');
      const isMatch = await bcrypt.compare('testpassword', existingUser.password);
      console.log('Password match:', isMatch);
      return;
    }

    const hashedPassword = await bcrypt.hash('testpassword', 10);
    const user = new User({
      firstName: 'abcd',
      lastName: 'efgh',
      email: 'abcd@gmail.com',
      password: hashedPassword,
    });
    await user.save();
    console.log('User created');
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await mongoose.connection.close();
  }
};

createTestUser();
