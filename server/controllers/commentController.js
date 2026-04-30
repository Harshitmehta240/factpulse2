// controllers/commentController.js
const Comment = require('../models/Comment');
const News    = require('../models/News');

// @desc    Get comments for an article
// @route   GET /api/comments/:newsId
// @access  Public
exports.getComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({ news: req.params.newsId, isApproved: true })
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: comments.length, data: comments });
  } catch (err) { next(err); }
};

// @desc    Add comment
// @route   POST /api/comments/:newsId
// @access  Private
exports.addComment = async (req, res, next) => {
  try {
    const article = await News.findById(req.params.newsId);
    if (!article) return res.status(404).json({ success: false, message: 'Article not found' });

    const comment = await Comment.create({
      news: req.params.newsId,
      user: req.user.id,
      text: req.body.text
    });

    await comment.populate('user', 'name avatar');
    res.status(201).json({ success: true, data: comment });
  } catch (err) { next(err); }
};

// @desc    Delete comment
// @route   DELETE /api/comments/:id
// @access  Private
exports.deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ success: false, message: 'Comment not found' });

    // Only owner or admin can delete
    if (comment.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    await comment.deleteOne();
    res.status(200).json({ success: true, message: 'Comment deleted' });
  } catch (err) { next(err); }
};
