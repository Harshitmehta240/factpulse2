// models/Comment.js
const mongoose = require('mongoose');

const CommentSchema = new mongoose.Schema({
  news:    { type: mongoose.Schema.Types.ObjectId, ref: 'News', required: true },
  user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  text:    { type: String, required: [true, 'Comment text is required'], maxlength: 500 },
  likes:   [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  isApproved: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Comment', CommentSchema);
