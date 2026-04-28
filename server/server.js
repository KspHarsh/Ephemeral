require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');
const roomRoutes = require('./routes/roomRoutes');
const socketHandler = require('./socket/socketHandler');

const app = express();
const server = http.createServer(app);

// Socket.IO setup with CORS
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    methods: ['GET', 'POST']
  },
  pingTimeout: 60000,
  pingInterval: 25000
});

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

// API Routes
app.use('/api/rooms', roomRoutes);

// Initialize Socket.IO
socketHandler(io);

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ephemeral';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('[MongoDB] Connected successfully');
    console.log('[MongoDB] TTL indexes will auto-delete expired documents');
  })
  .catch((err) => {
    console.error('[MongoDB] Connection error:', err);
  });

// Handle MongoDB connection events
mongoose.connection.on('error', (err) => {
  console.error('[MongoDB] Error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('[MongoDB] Disconnected');
});

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`\n========================================`);
  console.log(`  EPHEMERAL Server v1.0.0`);
  console.log(`  Port: ${PORT}`);
  console.log(`  Client: ${process.env.CLIENT_URL}`);
  console.log(`  MongoDB: ${MONGODB_URI}`);
  console.log(`========================================\n`);
});
