// server/routes/authRoutes.js
const express = require('express');
const router  = express.Router();
const {
  register,
  login,
  logout,
  getMe,
  updateProfile,
  changePassword,
  toggleSave,
  forgotPassword,
  resetPassword,
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');

// Public
router.post('/register',              register);
router.post('/login',                 login);
router.post('/logout',                logout);
router.post('/forgot-password',       forgotPassword);
router.put ('/reset-password/:token', resetPassword);

// Private
router.get ('/me',               protect, getMe);
router.put ('/update',           protect, updateProfile);
router.put ('/change-password',  protect, changePassword);
router.put ('/save/:newsId',     protect, toggleSave);

module.exports = router;