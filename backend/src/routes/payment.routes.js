import express from 'express';
import {
  createPaymentOrder,
  verifyPayment,
  handleWebhook,
  getPaymentDetails,
  createRefund,
  getPaymentHistory,
} from '../controllers/payment.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';

const router = express.Router();

// Public webhook route (verified with Razorpay signature)
router.post('/webhook', handleWebhook);

// Protected routes
router.use(protect);

router.post('/create-order', createPaymentOrder);
router.post('/verify', verifyPayment);
router.get('/history', getPaymentHistory);
router.get('/:paymentId', getPaymentDetails);

// Admin routes
router.post('/:paymentId/refund', authorize('admin'), createRefund);

export default router;
