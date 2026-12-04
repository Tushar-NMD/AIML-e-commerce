import express from 'express';
import {
  createOrder,
  getMyOrders,
  getOrder,
  cancelOrder,
  getAllOrders,
  updateOrderStatus,
  updateTrackingInfo,
  getOrderStats,
} from '../controllers/order.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';

const router = express.Router();

router.use(protect);

// User routes
router.post('/', createOrder);
router.get('/my-orders', getMyOrders);
router.get('/:id', getOrder);
router.put('/:id/cancel', cancelOrder);

// Admin routes
router.get('/', authorize('admin'), getAllOrders);
router.get('/stats/dashboard', authorize('admin'), getOrderStats);
router.put('/:id/status', authorize('admin'), updateOrderStatus);
router.put('/:id/tracking', authorize('admin'), updateTrackingInfo);

export default router;
