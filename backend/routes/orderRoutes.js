import express from 'express';
const router = express.Router();
import {
  createOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus
} from '../controllers/orderController.js';
import authMiddleware from '../middleware/authMiddleware.js';

// All order routes require authentication
router.use(authMiddleware);

// Create a new order
router.post('/', createOrder);

// Get user's orders with pagination
router.get('/', getUserOrders);

// Get specific order by ID
router.get('/:id', getOrderById);

// Update order status (admin only - for future implementation)
router.put('/:id/status', updateOrderStatus);

export default router;
