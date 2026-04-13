const express = require('express');
const { upload } = require('../config/cloudinary');
const { uploadImage } = require('../controllers/uploadController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Upload Product Image (protected)
router.post('/image', protect, upload.single('image'), uploadImage);

module.exports = router;
