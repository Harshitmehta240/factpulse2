// server/middleware/auth.js
const jwt  = require('jsonwebtoken');
const User = require('../models/User');

// ── Protect: verify JWT from header OR cookie ───────────────────────────────
// Priority: Authorization header first, then cookie (Remember Me)
exports.protect = async (req, res, next) => {
  let token;

  // 1) Try Authorization header: "Bearer <token>"
  if (req.headers.authorization?.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  // 2) Fallback: try httpOnly cookie (set when "Remember Me" is checked)
  if (!token && req.cookies?.factpulse_token) {
    token = req.cookies.factpulse_token;
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no token' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user      = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }
    if (!req.user.isActive) {
      return res.status(401).json({ success: false, message: 'Account deactivated' });
    }

    next();
  } catch (err) {
    // Clear invalid cookie if present
    if (req.cookies?.factpulse_token) {
      res.clearCookie('factpulse_token');
    }
    return res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
};

// ── Authorize: check user role ───────────────────────────────────────────────
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Role '${req.user.role}' is not allowed to access this route`,
      });
    }
    next();
  };
};