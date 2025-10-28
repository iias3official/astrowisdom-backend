const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Initialize express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check endpoint
app.get('/healthz', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'AstroWisdom API is running',
    timestamp: new Date().toISOString(),
  });
});

// Version endpoint
app.get('/version', (req, res) => {
  res.status(200).json({
    version: process.env.APP_VERSION || '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    name: 'AstroWisdom API',
  });
});

// API routes placeholder
app.get('/api', (req, res) => {
  res.status(200).json({
    message: 'AstroWisdom API',
    version: '1.0.0',
    endpoints: {
      health: '/healthz',
      version: '/version',
      auth: '/api/auth/*',
      users: '/api/users/*',
      astrologers: '/api/astrologers/*',
      chat: '/api/chat/*',
      calls: '/api/calls/*',
      wallet: '/api/wallet/*',
      horoscope: '/api/horoscope/*',
      reports: '/api/reports/*',
    },
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.method} ${req.path} not found`,
    timestamp: new Date().toISOString(),
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

// Start server
const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () => {
  console.log(`🚀 AstroWisdom API server running on port ${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🏥 Health check: http://localhost:${PORT}/healthz`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
  });
});

module.exports = app;
