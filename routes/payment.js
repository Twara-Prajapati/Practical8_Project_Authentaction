const express = require('express');
const { body } = require('express-validator');
const { processPayment, getPaymentStatus } = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Process Payment (protected)
router.post(
  '/pay',
  protect,
  [
    body('amount').isNumeric().withMessage('Amount must be a number'),
    body('cardNumber')
      .isLength({ min: 16, max: 16 })
      .withMessage('Card number must be 16 digits'),
    body('cardHolder').notEmpty().withMessage('Card holder name is required'),
  ],
  processPayment
);

// Get Payment Status (protected)
router.get('/status/:transactionId', protect, getPaymentStatus);

module.exports = router;
