import express from 'express';
import {
  getProductReviews,
  createReview,
  updateReview,
  deleteReview,
  markReviewHelpful,
  getMyReviews,
  getMyReviewForProduct,
  canReviewProduct,
  approveReview,
} from '../controllers/review.controller.js';
import { protect, authorize, optionalAuth } from '../middleware/auth.middleware.js';

const router = express.Router();

// Public routes
router.get('/product/:productId', optionalAuth, getProductReviews);

// Protected routes
router.post('/', protect, createReview);
router.get('/my-reviews', protect, getMyReviews);
router.get('/my-review/:productId', protect, getMyReviewForProduct);
router.get('/can-review/:productId', protect, canReviewProduct);
router.put('/:id', protect, updateReview);
router.delete('/:id', protect, deleteReview);
router.post('/:id/helpful', protect, markReviewHelpful);

// Admin routes
router.patch('/:id/approve', protect, authorize('admin'), approveReview);

export default router;
