import crypto from 'crypto';
import Razorpay from 'razorpay';
import Order from '../models/Order.model.js';

// Initialize Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'your_key_id',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'your_key_secret',
});

// @desc    Create Razorpay order
// @route   POST /api/payments/create-order
// @access  Private
export const createPaymentOrder = async (req, res, next) => {
  try {
    const { amount, currency = 'INR', orderId } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid amount',
      });
    }

    // Verify order belongs to user
    if (orderId) {
      const order = await Order.findById(orderId);

      if (!order) {
        return res.status(404).json({
          success: false,
          message: 'Order not found',
        });
      }

      if (order.user.toString() !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to access this order',
        });
      }
    }

    // Create Razorpay order
    const options = {
      amount: Math.round(amount * 100), // Convert to paise
      currency,
      receipt: orderId || `receipt_${Date.now()}`,
      notes: {
        userId: req.user.id,
        orderId: orderId || '',
      },
    };

    const razorpayOrder = await razorpay.orders.create(options);

    res.status(200).json({
      success: true,
      data: {
        orderId: razorpayOrder.id,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        keyId: process.env.RAZORPAY_KEY_ID,
      },
    });
  } catch (error) {
    console.error('Razorpay Order Creation Error:', error);
    next(error);
  }
};

// @desc    Verify Razorpay payment
// @route   POST /api/payments/verify
// @access  Private
export const verifyPayment = async (req, res, next) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      orderId,
    } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: 'Missing payment verification details',
      });
    }

    // Generate signature
    const sign = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(sign.toString())
      .digest('hex');

    // Verify signature
    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: 'Invalid payment signature',
      });
    }

    // Update order if orderId is provided
    if (orderId) {
      const order = await Order.findById(orderId);

      if (!order) {
        return res.status(404).json({
          success: false,
          message: 'Order not found',
        });
      }

      if (order.user.toString() !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to update this order',
        });
      }

      // Update payment info
      order.paymentInfo = {
        razorpayOrderId: razorpay_order_id,
        razorpayPaymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature,
        paidAt: new Date(),
      };
      order.paymentStatus = 'paid';
      order.orderStatus = 'confirmed';

      await order.save();
    }

    res.status(200).json({
      success: true,
      message: 'Payment verified successfully',
      data: {
        razorpayOrderId: razorpay_order_id,
        razorpayPaymentId: razorpay_payment_id,
      },
    });
  } catch (error) {
    console.error('Payment Verification Error:', error);
    next(error);
  }
};

// @desc    Handle Razorpay webhook
// @route   POST /api/payments/webhook
// @access  Public (but verified with Razorpay signature)
export const handleWebhook = async (req, res, next) => {
  try {
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
    const signature = req.headers['x-razorpay-signature'];

    if (!webhookSecret || !signature) {
      return res.status(400).json({
        success: false,
        message: 'Missing webhook signature',
      });
    }

    // Verify webhook signature
    const expectedSignature = crypto
      .createHmac('sha256', webhookSecret)
      .update(JSON.stringify(req.body))
      .digest('hex');

    if (expectedSignature !== signature) {
      return res.status(400).json({
        success: false,
        message: 'Invalid webhook signature',
      });
    }

    const event = req.body.event;
    const payload = req.body.payload.payment.entity;

    // Handle different webhook events
    switch (event) {
      case 'payment.captured':
        // Payment was successful
        console.log('Payment captured:', payload.id);
        // Update order status if needed
        break;

      case 'payment.failed':
        // Payment failed
        console.log('Payment failed:', payload.id);
        // Update order status to failed
        break;

      case 'refund.created':
        // Refund was created
        console.log('Refund created:', payload.id);
        break;

      default:
        console.log('Unhandled webhook event:', event);
    }

    res.status(200).json({ success: true, received: true });
  } catch (error) {
    console.error('Webhook Error:', error);
    next(error);
  }
};

// @desc    Get payment details
// @route   GET /api/payments/:paymentId
// @access  Private
export const getPaymentDetails = async (req, res, next) => {
  try {
    const payment = await razorpay.payments.fetch(req.params.paymentId);

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found',
      });
    }

    res.status(200).json({
      success: true,
      data: { payment },
    });
  } catch (error) {
    console.error('Payment Fetch Error:', error);
    next(error);
  }
};

// @desc    Create refund
// @route   POST /api/payments/:paymentId/refund
// @access  Private/Admin
export const createRefund = async (req, res, next) => {
  try {
    const { amount, notes } = req.body;
    const { paymentId } = req.params;

    // Create refund
    const refund = await razorpay.payments.refund(paymentId, {
      amount: amount ? Math.round(amount * 100) : undefined, // Partial or full refund
      notes: notes || {},
    });

    // Update order status to refunded
    const order = await Order.findOne({
      'paymentInfo.razorpayPaymentId': paymentId,
    });

    if (order) {
      order.paymentStatus = 'refunded';
      order.orderStatus = 'refunded';
      await order.save();
    }

    res.status(200).json({
      success: true,
      message: 'Refund created successfully',
      data: { refund },
    });
  } catch (error) {
    console.error('Refund Error:', error);
    next(error);
  }
};

// @desc    Get user's payment history
// @route   GET /api/payments/history
// @access  Private
export const getPaymentHistory = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const skip = (Number(page) - 1) * Number(limit);

    const orders = await Order.find({
      user: req.user.id,
      paymentStatus: { $in: ['paid', 'refunded'] },
    })
      .select('orderId paymentInfo paymentStatus pricing createdAt')
      .sort('-createdAt')
      .skip(skip)
      .limit(Number(limit));

    const total = await Order.countDocuments({
      user: req.user.id,
      paymentStatus: { $in: ['paid', 'refunded'] },
    });

    res.status(200).json({
      success: true,
      count: orders.length,
      total,
      pages: Math.ceil(total / Number(limit)),
      currentPage: Number(page),
      data: { payments: orders },
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createPaymentOrder,
  verifyPayment,
  handleWebhook,
  getPaymentDetails,
  createRefund,
  getPaymentHistory,
};
