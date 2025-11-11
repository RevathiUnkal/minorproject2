import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Order from '../models/orderModel.js';

dotenv.config();

const updateEstimatedDeliveryDates = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Find all orders without estimatedDeliveryDate
    const ordersWithoutDate = await Order.find({ estimatedDeliveryDate: { $exists: false } });

    console.log(`Found ${ordersWithoutDate.length} orders without estimated delivery dates`);

    for (const order of ordersWithoutDate) {
      // Calculate estimated delivery date: 3-5 days from order creation
      const createdAt = new Date(order.createdAt);
      const estimatedDeliveryDate = new Date(createdAt);
      estimatedDeliveryDate.setDate(createdAt.getDate() + Math.floor(Math.random() * 3) + 3); // 3-5 days

      // Update the order
      await Order.findByIdAndUpdate(order._id, { estimatedDeliveryDate });
      console.log(`Updated order ${order.orderNumber} with estimated delivery date: ${estimatedDeliveryDate.toISOString()}`);
    }

    console.log('All orders updated successfully');
  } catch (error) {
    console.error('Error updating orders:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the script
updateEstimatedDeliveryDates();
