// routes/commentRoutes.js
const express = require('express');
const router  = express.Router();
const { getComments, addComment, deleteComment } = require('../controllers/commentController');
const { protect } = require('../middleware/auth');

router.get   ('/:newsId', getComments);
router.post  ('/:newsId', protect, addComment);
router.delete('/:id',     protect, deleteComment);

module.exports = router;
