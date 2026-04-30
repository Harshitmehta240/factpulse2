// controllers/adminController.js
const User    = require('../models/User');
const News    = require('../models/News');
const Comment = require('../models/Comment');

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
exports.getStats = async (req, res, next) => {
  try {
    const [totalNews, totalUsers, totalComments, featuredCount] = await Promise.all([
      News.countDocuments(),
      User.countDocuments(),
      Comment.countDocuments(),
      News.countDocuments({ isFeatured: true }),
    ]);

    // Category breakdown
    const categoryStats = await News.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // Recent articles
    const recentNews = await News.find()
      .populate('author', 'name')
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      data: { totalNews, totalUsers, totalComments, featuredCount, categoryStats, recentNews }
    });
  } catch (err) { next(err); }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: users.length, data: users });
  } catch (err) { next(err); }
};

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
// @access  Private/Admin
exports.updateUserRole = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role: req.body.role },
      { new: true }
    );
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.status(200).json({ success: true, data: user });
  } catch (err) { next(err); }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    await user.deleteOne();
    res.status(200).json({ success: true, message: 'User deleted' });
  } catch (err) { next(err); }
};

// @desc    Toggle article featured status
// @route   PUT /api/admin/news/:id/feature
// @access  Private/Admin
exports.toggleFeatured = async (req, res, next) => {
  try {
    const article = await News.findById(req.params.id);
    if (!article) return res.status(404).json({ success: false, message: 'Article not found' });
    article.isFeatured = !article.isFeatured;
    await article.save();
    res.status(200).json({ success: true, isFeatured: article.isFeatured });
  } catch (err) { next(err); }
};
