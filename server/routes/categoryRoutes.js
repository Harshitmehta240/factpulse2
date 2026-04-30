// routes/categoryRoutes.js
const express  = require('express');
const router   = express.Router();
const Category = require('../models/Category');
const { protect, authorize } = require('../middleware/auth');

// GET all categories
router.get('/', async (req, res) => {
  const cats = await Category.find({ isActive: true });
  res.json({ success: true, data: cats });
});

// POST create category (admin)
router.post('/', protect, authorize('admin'), async (req, res, next) => {
  try {
    const { name, description, color } = req.body;
    const slug = name.toLowerCase().replace(/\s+/g, '-');
    const cat  = await Category.create({ name, slug, description, color });
    res.status(201).json({ success: true, data: cat });
  } catch (err) { next(err); }
});

// DELETE category (admin)
router.delete('/:id', protect, authorize('admin'), async (req, res, next) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Category deleted' });
  } catch (err) { next(err); }
});

module.exports = router;
