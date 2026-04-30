// routes/adminRoutes.js
const express = require('express');
const router  = express.Router();
const { getStats, getAllUsers, updateUserRole, deleteUser, toggleFeatured } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

// All admin routes require login + admin role
router.use(protect, authorize('admin'));

router.get ('/stats',              getStats);
router.get ('/users',              getAllUsers);
router.put ('/users/:id/role',     updateUserRole);
router.delete('/users/:id',        deleteUser);
router.put ('/news/:id/feature',   toggleFeatured);

module.exports = router;
