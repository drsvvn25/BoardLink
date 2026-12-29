require('dotenv').config();

const express   = require('express');
const helmet    = require('helmet');
const cors      = require('cors');
const morgan    = require('morgan');
const connectDB = require('./config/db');

const { apiLimiter }        = require('./middleware/rateLimiter');
const errorHandler          = require('./middleware/errorHandler');

const healthRoutes       = require('./routes/health.routes');
const authRoutes         = require('./routes/auth.routes');
const boardRoutes        = require('./routes/boards.routes');
const reservationRoutes  = require('./routes/reservations.routes');
const userRoutes         = require('./routes/users.routes');

// ── 1. Connect to MongoDB ─────────────────────────────────────────────────────
connectDB();

// ── 2. Create app ─────────────────────────────────────────────────────────────
const app = express();

// ── 3. Security headers (Helmet) ──────────────────────────────────────────────
app.use(
  helmet({
    contentSecurityPolicy: process.env.NODE_ENV === 'production',
    crossOriginEmbedderPolicy: false,
  })
);

// ── 4. CORS whitelist ─────────────────────────────────────────────────────────
const allowedOrigins = (process.env.CORS_ORIGINS || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (mobile apps, curl, Postman)
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS: origin ${origin} not allowed`));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// ── 5. Body parsers ───────────────────────────────────────────────────────────
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// ── 6. Request logger ─────────────────────────────────────────────────────────
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
}

// ── 7. Global rate limiter ────────────────────────────────────────────────────
app.use('/api/', apiLimiter);

// ── 8. Routes ─────────────────────────────────────────────────────────────────
/**
 * API Route Map
 * GET  /api/health                    – Health check
 * POST /api/auth/register             – Register a new user
 * POST /api/auth/login                – Log in, receive JWT
 * GET  /api/auth/me                   – Get current user (protected)
 * GET  /api/boards                    – List all boards (public)
 * GET  /api/boards/:id                – Board detail (public)
 * POST /api/boards                    – Create board (admin)
 * PUT  /api/boards/:id                – Update board (admin)
 * DEL  /api/boards/:id                – Delete board (admin)
 * GET  /api/reservations              – My reservations (customer/admin)
 * POST /api/reservations              – Create reservation (customer)
 * DEL  /api/reservations/:id         – Cancel reservation (customer/admin)
 * GET  /api/reservations/admin/all    – All reservations (admin)
 * GET  /api/users                     – List users (admin)
 * GET  /api/users/:id                 – User detail (admin)
 * PUT  /api/users/:id                 – Update user (admin)
 */
app.use('/api/health',       healthRoutes);
app.use('/api/auth',         authRoutes);
app.use('/api/boards',       boardRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/users',        userRoutes);

// ── 9. 404 handler ────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found.` });
});

// ── 10. Central error handler ─────────────────────────────────────────────────
app.use(errorHandler);

// ── 11. Start server ──────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`[Server] Running on port ${PORT} (${process.env.NODE_ENV || 'development'})`);
});

module.exports = app;
