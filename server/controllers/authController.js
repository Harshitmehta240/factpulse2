// server/controllers/authController.js
const User       = require('../models/User');
const crypto     = require('crypto');
const nodemailer = require('nodemailer');

// ── Email transporter (Nodemailer) ──────────────────────────────────────────
const createTransporter = () => nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ── Cookie options helper ────────────────────────────────────────────────────
// rememberMe = true  → cookie lives 30 days
// rememberMe = false → cookie lives 1 day (session-like)
const getCookieOptions = (rememberMe = false) => ({
  httpOnly: true,                                        // JS cannot read it (XSS safe)
  secure:   process.env.NODE_ENV === 'production',       // HTTPS only in prod
  sameSite: 'lax',                                       // CSRF protection
  maxAge:   rememberMe
    ? 30 * 24 * 60 * 60 * 1000   // 30 days in ms
    :  1 * 24 * 60 * 60 * 1000,  //  1 day  in ms
});

// ── Helper: send JWT in response body + set httpOnly cookie ──────────────────
const sendToken = (user, statusCode, res, rememberMe = false) => {
  const token = user.getSignedToken();

  // Set JWT as httpOnly cookie on the browser
  res.cookie('factpulse_token', token, getCookieOptions(rememberMe));

  res.status(statusCode).json({
    success: true,
    token,
    rememberMe,
    user: {
      id:     user._id,
      name:   user.name,
      email:  user.email,
      role:   user.role,
      avatar: user.avatar,
      bio:    user.bio,
    },
  });
};

// ── @desc    Register new user
// ── @route   POST /api/auth/register
// ── @access  Public
exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please fill all fields' });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    const user = await User.create({ name, email, password });
    sendToken(user, 201, res, false);
  } catch (err) {
    next(err);
  }
};

// ── @desc    Login user
// ── @route   POST /api/auth/login
// ── @access  Public
// ── NOW ACCEPTS: { email, password, rememberMe }
exports.login = async (req, res, next) => {
  try {
    const { email, password, rememberMe = false } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    if (!user.isActive) {
      return res.status(401).json({ success: false, message: 'Account has been deactivated' });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    // Pass rememberMe → controls cookie expiry (30 days vs 1 day)
    sendToken(user, 200, res, rememberMe);
  } catch (err) {
    next(err);
  }
};

// ── @desc    Logout user — clears cookie + destroys session
// ── @route   POST /api/auth/logout
// ── @access  Public
exports.logout = (req, res) => {
  // Expire the cookie immediately by setting it to a past date
  res.cookie('factpulse_token', '', {
    httpOnly: true,
    secure:   process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    expires:  new Date(0),   // Jan 1, 1970 = instantly expired
  });

  // Destroy express-session if it exists
  if (req.session) {
    req.session.destroy(() => {});
  }

  res.status(200).json({ success: true, message: 'Logged out successfully' });
};

// ── @desc    Get current logged in user
// ── @route   GET /api/auth/me
// ── @access  Private
exports.getMe = async (req, res) => {
  const user = await User.findById(req.user.id).populate('savedArticles', 'title image category');
  res.status(200).json({ success: true, user });
};

// ── @desc    Update profile (name, bio, avatar)
// ── @route   PUT /api/auth/update
// ── @access  Private
exports.updateProfile = async (req, res, next) => {
  try {
    const { name, bio, avatar } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, bio, avatar },
      { new: true, runValidators: true }
    );
    res.status(200).json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

// ── @desc    Change password (when logged in)
// ── @route   PUT /api/auth/change-password
// ── @access  Private
exports.changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user.id).select('+password');

    const isMatch = await user.matchPassword(currentPassword);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Current password is incorrect' });
    }

    user.password = newPassword;
    await user.save();
    sendToken(user, 200, res);
  } catch (err) {
    next(err);
  }
};

// ── @desc    Forgot password — sends reset email
// ── @route   POST /api/auth/forgot-password
// ── @access  Public
exports.forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, message: 'Please provide your email address' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      // Security: don't reveal whether email exists
      return res.status(200).json({
        success: true,
        message: 'If this email is registered, you will receive a reset link shortly.',
      });
    }

    const resetToken = user.getResetPasswordToken();
    await user.save({ validateBeforeSave: false });

    const resetUrl = `${process.env.CLIENT_URL || 'http://localhost:5173'}/reset-password/${resetToken}`;

    const htmlEmail = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reset Your FactPulse Password</title>
</head>
<body style="margin:0;padding:0;background:#f3efe8;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f3efe8;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="580" cellpadding="0" cellspacing="0" style="background:#ffffff;border:1px solid #e2ddd6;">
          <tr>
            <td style="background:#09090b;padding:28px 40px;border-top:4px solid #bf4626;">
              <span style="font-family:Georgia,serif;font-size:28px;font-weight:900;color:#bf4626;letter-spacing:2px;">Fact</span><span style="font-family:Georgia,serif;font-size:28px;font-weight:900;color:#ffffff;letter-spacing:2px;">Pulse</span>
              <span style="display:inline-block;background:#bf4626;color:#fff;font-size:9px;font-weight:700;letter-spacing:2px;padding:2px 6px;margin-left:8px;vertical-align:middle;">LIVE</span>
            </td>
          </tr>
          <tr>
            <td style="padding:44px 40px 36px;">
              <h1 style="margin:0 0 8px;font-family:Georgia,serif;font-size:26px;font-weight:700;color:#09090b;">Reset Your Password</h1>
              <p style="margin:0 0 24px;font-size:15px;color:#71717a;line-height:1.6;">
                Hi <strong style="color:#09090b;">${user.name}</strong>, we received a request to reset the password for your FactPulse account.
              </p>
              <p style="margin:0 0 28px;font-size:15px;color:#3f3f46;line-height:1.7;">
                Click the button below to set a new password. This link will expire in <strong>15 minutes</strong>.
              </p>
              <table cellpadding="0" cellspacing="0" style="margin:0 0 32px;">
                <tr>
                  <td style="background:#bf4626;">
                    <a href="${resetUrl}" style="display:inline-block;background:#bf4626;color:#ffffff;font-family:'Segoe UI',Arial,sans-serif;font-size:14px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;padding:16px 36px;text-decoration:none;">
                      Reset Password →
                    </a>
                  </td>
                </tr>
              </table>
              <div style="background:#f3efe8;border-left:3px solid #c9973a;padding:14px 18px;margin-bottom:28px;">
                <p style="margin:0;font-size:13px;color:#71717a;line-height:1.6;">
                  🔒 <strong style="color:#09090b;">Didn't request this?</strong> You can safely ignore this email. Your password will not be changed unless you click the button above.
                </p>
              </div>
              <p style="margin:0 0 6px;font-size:12px;color:#a1a1aa;">If the button doesn't work, copy and paste this link:</p>
              <p style="margin:0;font-size:11px;color:#bf4626;word-break:break-all;">${resetUrl}</p>
            </td>
          </tr>
          <tr>
            <td style="background:#f9f8f5;border-top:1px solid #e2ddd6;padding:20px 40px;">
              <p style="margin:0;font-size:12px;color:#a1a1aa;">© ${new Date().getFullYear()} FactPulse · Truth in Every Pulse</p>
              <p style="margin:4px 0 0;font-size:11px;color:#a1a1aa;">This email was sent to ${user.email}</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    try {
      const transporter = createTransporter();
      await transporter.sendMail({
        from:    `"FactPulse" <${process.env.EMAIL_USER}>`,
        to:      user.email,
        subject: '🔐 Reset Your FactPulse Password',
        html:    htmlEmail,
      });

      res.status(200).json({
        success: true,
        message: 'Password reset email sent! Check your inbox (and spam folder).',
      });
    } catch (emailErr) {
      console.error('Email send error:', emailErr);
      user.resetPasswordToken  = undefined;
      user.resetPasswordExpire = undefined;
      await user.save({ validateBeforeSave: false });
      return res.status(500).json({ success: false, message: 'Email could not be sent. Please try again.' });
    }
  } catch (err) {
    next(err);
  }
};

// ── @desc    Reset password using token from email link
// ── @route   PUT /api/auth/reset-password/:token
// ── @access  Public
exports.resetPassword = async (req, res, next) => {
  try {
    const { password, confirmPassword } = req.body;

    if (!password || !confirmPassword) {
      return res.status(400).json({ success: false, message: 'Please provide both password fields' });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ success: false, message: 'Passwords do not match' });
    }
    if (password.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
    }

    const hashedToken = crypto
      .createHash('sha256')
      .update(req.params.token)
      .digest('hex');

    const user = await User.findOne({
      resetPasswordToken:  hashedToken,
      resetPasswordExpire: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Reset link is invalid or has expired. Please request a new one.',
      });
    }

    user.password            = password;
    user.resetPasswordToken  = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();

    // Send confirmation email
    try {
      const transporter = createTransporter();
      await transporter.sendMail({
        from:    `"FactPulse" <${process.env.EMAIL_USER}>`,
        to:      user.email,
        subject: '✅ FactPulse Password Changed Successfully',
        html: `
          <div style="font-family:Arial,sans-serif;max-width:500px;margin:0 auto;padding:40px 20px;">
            <div style="background:#09090b;padding:20px;border-top:4px solid #bf4626;margin-bottom:24px;">
              <span style="font-size:22px;font-weight:900;color:#bf4626;">Fact</span><span style="font-size:22px;font-weight:900;color:#fff;">Pulse</span>
            </div>
            <h2 style="color:#09090b;font-family:Georgia,serif;">Password Changed Successfully ✅</h2>
            <p style="color:#3f3f46;line-height:1.6;">Hi <strong>${user.name}</strong>, your FactPulse password has been changed successfully.</p>
            <p style="color:#71717a;font-size:13px;">If you did not make this change, please contact us immediately at support@factpulse.in</p>
            <div style="margin-top:24px;padding-top:20px;border-top:1px solid #e2ddd6;">
              <p style="color:#a1a1aa;font-size:12px;">© ${new Date().getFullYear()} FactPulse · Truth in Every Pulse</p>
            </div>
          </div>
        `,
      });
    } catch (e) {
      console.log('Confirmation email failed (non-critical):', e.message);
    }

    sendToken(user, 200, res);
  } catch (err) {
    next(err);
  }
};

// ── @desc    Save / unsave article
// ── @route   PUT /api/auth/save/:newsId
// ── @access  Private
exports.toggleSave = async (req, res, next) => {
  try {
    const user    = await User.findById(req.user.id);
    const newsId  = req.params.newsId;
    const isSaved = user.savedArticles.includes(newsId);

    if (isSaved) {
      user.savedArticles = user.savedArticles.filter(id => id.toString() !== newsId);
    } else {
      user.savedArticles.push(newsId);
    }

    await user.save();
    res.status(200).json({
      success: true,
      message: isSaved ? 'Article unsaved' : 'Article saved',
      savedArticles: user.savedArticles,
    });
  } catch (err) {
    next(err);
  }
};