// routes/newsRoutes.js
const express = require('express');
const router  = express.Router();
const {
  getAllNews, getNewsById, createNews, updateNews,
  deleteNews, toggleLike, getFeatured
} = require('../controllers/newsController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

// ⚠️ /featured MUST be before /:id — otherwise Express reads "featured" as an id param
router.get('/featured',    getFeatured);
router.get('/',            getAllNews);
router.get('/:id',         getNewsById);

// Private routes
router.post('/',           protect, authorize('admin','editor'), upload.single('image'), createNews);
router.put('/:id/like',    protect, toggleLike);                            // ⚠️ specific before generic
router.put('/:id',         protect, authorize('admin','editor'), upload.single('image'), updateNews);
router.delete('/:id',      protect, authorize('admin'), deleteNews);

module.exports = router;