// routes/uploadRoutes.js
const express = require('express');
const router  = express.Router();
const upload  = require('../middleware/upload');
const { protect, authorize } = require('../middleware/auth');

// @route   POST /api/upload
// @access  Private/Admin/Editor
router.post('/', protect, authorize('admin', 'editor'), upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }
  res.status(200).json({
    success: true,
    message: 'Image uploaded successfully',
    url: `/uploads/${req.file.filename}`,
    fullUrl: `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`
  });
});

module.exports = router;
