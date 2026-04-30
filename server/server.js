// ============================================================
//  FactPulse Backend — server.js
// ============================================================

const express       = require('express');
const mongoose      = require('mongoose');
const cors          = require('cors');
const morgan        = require('morgan');
const path          = require('path');
const cookieParser  = require('cookie-parser');
const session       = require('express-session');
require('dotenv').config();

const app = express();

// ============================================================
//  MIDDLEWARE
// ============================================================

// CORS — allow React frontend with credentials (cookies)
app.use(cors({
  origin: ['http://localhost:5176', 'http://localhost:5173', 'http://localhost:3000'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,   // ← REQUIRED for cookies to work cross-origin
}));
app.options('*', cors());

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Cookie Parser — reads req.cookies ──────────────────────
// Must come BEFORE session and routes
app.use(cookieParser(process.env.COOKIE_SECRET || 'factpulse_cookie_secret'));

// ── Express Session ────────────────────────────────────────
// Stores session data server-side, sends session ID cookie to client
app.use(session({
  secret:            process.env.SESSION_SECRET || 'factpulse_session_secret',
  resave:            false,   // Don't save session if nothing changed
  saveUninitialized: false,   // Don't create session until something stored
  cookie: {
    httpOnly:  true,           // JS cannot access cookie (XSS protection)
    secure:    process.env.NODE_ENV === 'production', // HTTPS only in prod
    sameSite:  'lax',          // CSRF protection
    maxAge:    7 * 24 * 60 * 60 * 1000,  // 7 days default
  },
  name: 'factpulse.sid',       // Custom session cookie name
}));

// Morgan — request logger
app.use(morgan('dev'));

// Static files
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// ============================================================
//  DATABASE CONNECTION
// ============================================================
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    console.error(`❌ MongoDB Error: ${err.message}`);
    process.exit(1);
  }
};

// ============================================================
//  ROUTES
// ============================================================
const authRoutes     = require('./routes/authRoutes');
const newsRoutes     = require('./routes/newsRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const commentRoutes  = require('./routes/commentRoutes');
const adminRoutes    = require('./routes/adminRoutes');
const uploadRoutes   = require('./routes/uploadRoutes');

app.use('/api/auth',       authRoutes);
app.use('/api/news',       newsRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/comments',   commentRoutes);
app.use('/api/admin',      adminRoutes);
app.use('/api/upload',     uploadRoutes);

// ============================================================
//  ROOT — Health Check
// ============================================================
app.get('/', (req, res) => {
  res.json({
    success:  true,
    message:  '🚀 FactPulse API is running',
    version:  '1.0.0',
    endpoints: {
      auth:       '/api/auth',
      news:       '/api/news',
      categories: '/api/categories',
      comments:   '/api/comments',
      admin:      '/api/admin',
      upload:     '/api/upload',
    }
  });
});

// ============================================================
//  404 HANDLER
// ============================================================
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

// ============================================================
//  GLOBAL ERROR HANDLER
// ============================================================
app.use((err, req, res, next) => {
  console.error('🔴 Error:', err.message);

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(400).json({ success: false, message: `${field} already exists` });
  }
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ success: false, message: messages.join(', ') });
  }
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ success: false, message: 'Invalid token' });
  }
  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({ success: false, message: 'Token expired' });
  }

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

// ============================================================
//  START SERVER
// ============================================================
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`\n🔥 FactPulse Server running on http://localhost:${PORT}`);
    console.log(`📦 Environment: ${process.env.NODE_ENV}`);
    console.log(`🍪 Cookies & Sessions: enabled`);
    console.log(`📂 Static files: http://localhost:${PORT}/uploads\n`);
  });
});