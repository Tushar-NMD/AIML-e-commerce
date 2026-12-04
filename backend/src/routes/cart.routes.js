import express from 'express';
import {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
  mergeCart,
  validateCart,
} from '../controllers/cart.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.use(protect);

router.get('/', getCart);
router.get('/validate', validateCart);
router.post('/', addToCart);
router.post('/merge', mergeCart);
router.put('/:itemId', updateCartItem);
router.delete('/', clearCart);
router.delete('/:itemId', removeFromCart);

export default router;
