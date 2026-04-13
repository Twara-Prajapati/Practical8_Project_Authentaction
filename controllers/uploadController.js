// @route   POST /api/upload/image
// @desc    Upload product image to Cloudinary
// @access  Private
const uploadImage = (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: 'No image file provided. Please upload an image.',
    });
  }

  res.status(200).json({
    success: true,
    message: 'Image uploaded successfully',
    imageUrl: req.file.path,
    publicId: req.file.filename,
  });
};

module.exports = { uploadImage };
