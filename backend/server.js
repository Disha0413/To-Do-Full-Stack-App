// server.js
// Entry point for the TaskFlow backend
// Configures Express, connects to MongoDB, registers middleware and routes
console.log('Starting server...');
require('dotenv').config();
console.log('ENV loaded, URI:', process.env.MONGODB_URI ? 'found' : 'MISSING');
require('dotenv').config(); // Load .env variables before anything else

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
const { errorHandler, notFound } = require('./middleware/errorHandler');

// ─────────────────────────────────────────────
// Initialize Express app
// ─────────────────────────────────────────────
const app = express();
const PORT = process.env.PORT || 5000;

// ─────────────────────────────────────────────
// Connect to MongoDB
// ─────────────────────────────────────────────
connectDB();

// ─────────────────────────────────────────────
// Global Middleware
// ─────────────────────────────────────────────

// Enable CORS so the React frontend (on a different port) can call this API
// In production, replace the origin with your actual frontend domain
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Parse incoming JSON request bodies (replaces body-parser in modern Express)
app.use(express.json());

// Parse URL-encoded form data
app.use(express.urlencoded({ extended: true }));

// ─────────────────────────────────────────────
// Request Logger (simple, dev-only)
// ─────────────────────────────────────────────
if (process.env.NODE_ENV === 'development') {
  app.use((req, res, next) => {
    console.log(`📨 ${req.method} ${req.originalUrl}`);
    next();
  });
}

// ─────────────────────────────────────────────
// Routes
// ─────────────────────────────────────────────

// Health check endpoint - useful for monitoring and testing connectivity
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'TaskFlow API is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
  });
});

// Mount task routes at /items (all routes defined in taskRoutes.js will be prefixed with /items)
app.use('/items', taskRoutes);

// ─────────────────────────────────────────────
// Error Handling Middleware (must come LAST)
// ─────────────────────────────────────────────
app.use(notFound);        // Handles unmatched routes (404)
app.use(errorHandler);    // Handles all other errors

// ─────────────────────────────────────────────
// Start Server
// ─────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 TaskFlow Backend running on http://localhost:${PORT}`);
  console.log(`📋 API Endpoints:`);
  console.log(`   GET    http://localhost:${PORT}/items`);
  console.log(`   POST   http://localhost:${PORT}/items`);
  console.log(`   PATCH  http://localhost:${PORT}/items/:id`);
  console.log(`   DELETE http://localhost:${PORT}/items/:id`);
  console.log(`   GET    http://localhost:${PORT}/health\n`);
});

module.exports = app;