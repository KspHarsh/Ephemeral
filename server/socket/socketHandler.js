const Message = require('../models/Message');
const Room = require('../models/Room');

// Track active users per room: { roomId: { socketId: username } }
const roomUsers = {};

// Rate limiting: track last message time per socket
const rateLimits = {};
const RATE_LIMIT_MS = 500; // Min 500ms between messages

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log(`[Socket] Connected: ${socket.id}`);

    // Join a room
    socket.on('joinRoom', async ({ roomId, username }) => {
      try {
        // Validate room exists
        const room = await Room.findOne({ roomId });
        if (!room) {
          socket.emit('error', { message: 'Room not found or has expired' });
          return;
        }

        if (new Date() > room.expiresAt) {
          socket.emit('error', { message: 'Room has expired' });
          return;
        }

        // Join the socket room
        socket.join(roomId);

        // Track user
        if (!roomUsers[roomId]) {
          roomUsers[roomId] = {};
        }
        roomUsers[roomId][socket.id] = username;

        // Store room info on socket for disconnect
        socket.roomId = roomId;
        socket.username = username;

        // Notify room of new user
        io.to(roomId).emit('userJoined', {
          username,
          users: Object.values(roomUsers[roomId]),
          timestamp: new Date()
        });

        // Send room info to the joining user
        socket.emit('roomData', {
          roomName: room.roomName,
          roomId: room.roomId,
          expiresAt: room.expiresAt,
          users: Object.values(roomUsers[roomId])
        });

        console.log(`[Socket] ${username} joined room ${roomId}`);
      } catch (error) {
        console.error('[Socket] Error joining room:', error);
        socket.emit('error', { message: 'Failed to join room' });
      }
    });

    // Send a message
    socket.on('sendMessage', async ({ roomId, senderName, text, type = 'text', language = 'plaintext' }) => {
      try {
        // Validate inputs
        if (!text || !text.trim()) return;
        if (!roomId || !senderName) return;

        // Rate limiting
        const now = Date.now();
        if (rateLimits[socket.id] && now - rateLimits[socket.id] < RATE_LIMIT_MS) {
          socket.emit('error', { message: 'Sending too fast. Please slow down.' });
          return;
        }
        rateLimits[socket.id] = now;

        // Validate room exists
        const room = await Room.findOne({ roomId });
        if (!room || new Date() > room.expiresAt) {
          socket.emit('error', { message: 'Room has expired' });
          return;
        }

        // Create message — preserve exact text for code (don't trim whitespace)
        const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
        const message = new Message({
          roomId,
          senderName: senderName.trim(),
          text: type === 'code' ? text : text.trim(),
          type,
          language: type === 'code' ? language : 'plaintext',
          expiresAt
        });

        await message.save();

        // Broadcast to room
        io.to(roomId).emit('receiveMessage', {
          _id: message._id,
          roomId: message.roomId,
          senderName: message.senderName,
          text: message.text,
          type: message.type,
          language: message.language,
          createdAt: message.createdAt
        });

      } catch (error) {
        console.error('[Socket] Error sending message:', error);
        socket.emit('error', { message: 'Failed to send message' });
      }
    });

    // Typing indicator
    socket.on('typingIndicator', ({ roomId, username, isTyping }) => {
      socket.to(roomId).emit('typingIndicator', { username, isTyping });
    });

    // Disconnect
    socket.on('disconnect', () => {
      const { roomId, username } = socket;

      if (roomId && roomUsers[roomId]) {
        delete roomUsers[roomId][socket.id];
        delete rateLimits[socket.id];

        // Notify room
        io.to(roomId).emit('userLeft', {
          username,
          users: Object.values(roomUsers[roomId]),
          timestamp: new Date()
        });

        // Cleanup empty rooms from memory
        if (Object.keys(roomUsers[roomId]).length === 0) {
          delete roomUsers[roomId];
        }

        console.log(`[Socket] ${username} left room ${roomId}`);
      }
    });
  });
};
