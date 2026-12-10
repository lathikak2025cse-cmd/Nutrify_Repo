const express = require('express');
const helmet = require('helmet');
const cors = require('cors');

// Route configurations
const userRoutes = require('./Routes/userRoutes');
const foodRoutes = require('./Routes/foodRoutes');
const trackRoutes = require('./Routes/trackRoutes');

const app = express();

// Trust Render's reverse proxy so express-rate-limit uses real client IPs
app.set('trust proxy', 1);

// Allowed CORS origins from FRONTEND_URL (comma-separated) + local dev
const allowedOrigins = (process.env.FRONTEND_URL || '')
  .split(',')
  .map((origin) => origin.trim().replace(/\/+$/, ''))
  .filter(Boolean);

app.use(helmet());
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.length === 0) {
        return callback(null, true);
      }
      const normalized = origin.replace(/\/+$/, '');
      if (
        allowedOrigins.includes(normalized) ||
        /^http:\/\/localhost:\d+$/.test(normalized) ||
        /^http:\/\/127\.0\.0\.1:\d+$/.test(normalized)
      ) {
        return callback(null, true);
      }
      const err = new Error(`Origin ${origin} not allowed by CORS`);
      err.status = 403;
      return callback(err);
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);
app.use(express.json());

// Health check endpoints for Render
app.get('/', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'Nutrify API' });
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// API Routes
app.use('/api/users', userRoutes);
app.use('/api/tracks', trackRoutes);
app.use('/api/foods', foodRoutes);

// JSON 404 handler
app.use((req, res) => {
  res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Global error handler
app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }
  const status = err.status || 500;
  res.status(status).json({
    message: err.message || 'Internal Server Error',
  });
});

module.exports = app;
