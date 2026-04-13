const { validationResult } = require('express-validator');

// @route   POST /api/payment/pay
// @desc    Dummy payment API - returns success or failure
// @access  Private
const processPayment = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { amount, cardNumber, cardHolder } = req.body;

  // Simulate failure for invalid card numbers
  if (cardNumber === '0000000000000000') {
    return res.status(400).json({
      success: false,
      status: 'failure',
      message: 'Payment failed. Card declined.',
      transactionId: null,
    });
  }

  // Simulate success
  const transactionId = 'TXN' + Date.now();

  res.status(200).json({
    success: true,
    status: 'success',
    message: `Payment of ₹${amount} processed successfully.`,
    transactionId,
    paidBy: cardHolder,
    timestamp: new Date().toISOString(),
  });
};

// @route   GET /api/payment/status/:transactionId
// @desc    Check payment status (dummy)
// @access  Private
const getPaymentStatus = (req, res) => {
  const { transactionId } = req.params;

  if (!transactionId.startsWith('TXN')) {
    return res.status(404).json({
      success: false,
      message: 'Transaction not found.',
    });
  }

  res.status(200).json({
    success: true,
    transactionId,
    status: 'completed',
    message: 'Payment was successful.',
  });
};

module.exports = { processPayment, getPaymentStatus };
