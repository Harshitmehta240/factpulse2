// models/News.js
const mongoose = require('mongoose');

const NewsSchema = new mongoose.Schema({
  title: {
    type: String, required: [true, 'Title is required'],
    trim: true, maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String, required: [true, 'Description is required'],
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  content: { type: String, required: [true, 'Content is required'] },
  image:   { type: String, default: '' },
  category: {
    type: String, required: [true, 'Category is required'],
    enum: ['Politics', 'Business', 'Sports', 'Technology', 'Entertainment', 'Health', 'Fact Check', 'World']
  },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tags:   [{ type: String, trim: true }],
  credibilityScore: { type: Number, default: 95, min: 0, max: 100 },
  isFeatured: { type: Boolean, default: false },
  isLive:     { type: Boolean, default: false },
  isPublished:{ type: Boolean, default: true },
  views:      { type: Number, default: 0 },
  readTime:   { type: String, default: '3 min read' },
  likes:      [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true });

// Auto-compute readTime ONLY when content changes
NewsSchema.pre('save', function(next) {
  if (!this.isModified('content')) return next();
  const wordsPerMinute = 200;
  const wordCount = this.content.split(' ').length;
  const minutes = Math.ceil(wordCount / wordsPerMinute);
  this.readTime = `${minutes} min read`;
  next();
});

// Virtual for likes count
NewsSchema.virtual('likesCount').get(function() {
  return this.likes.length;
});

NewsSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('News', NewsSchema);