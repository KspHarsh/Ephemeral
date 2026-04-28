const Room = require('../models/Room');
const Message = require('../models/Message');
const { nanoid } = require('nanoid');

// Create a new room
exports.createRoom = async (req, res) => {
  try {
    const { roomName } = req.body;

    if (!roomName || !roomName.trim()) {
      return res.status(400).json({ error: 'Room name is required' });
    }

    const roomId = nanoid(8); // Short unique ID
    const createdAt = new Date();
    const expiresAt = new Date(createdAt.getTime() + 24 * 60 * 60 * 1000); // 24 hours

    const room = new Room({
      roomName: roomName.trim(),
      roomId,
      createdAt,
      expiresAt
    });

    await room.save();

    res.status(201).json({
      success: true,
      room: {
        roomName: room.roomName,
        roomId: room.roomId,
        createdAt: room.createdAt,
        expiresAt: room.expiresAt
      }
    });
  } catch (error) {
    console.error('Error creating room:', error);
    res.status(500).json({ error: 'Failed to create room' });
  }
};

// Get room by roomId
exports.getRoom = async (req, res) => {
  try {
    const { roomId } = req.params;

    if (!roomId) {
      return res.status(400).json({ error: 'Room ID is required' });
    }

    const room = await Room.findOne({ roomId });

    if (!room) {
      return res.status(404).json({ error: 'Room not found or has expired' });
    }

    // Check if room has expired
    if (new Date() > room.expiresAt) {
      return res.status(404).json({ error: 'Room has expired' });
    }

    res.json({
      success: true,
      room: {
        roomName: room.roomName,
        roomId: room.roomId,
        createdAt: room.createdAt,
        expiresAt: room.expiresAt
      }
    });
  } catch (error) {
    console.error('Error getting room:', error);
    res.status(500).json({ error: 'Failed to get room' });
  }
};

// Get messages for a room
exports.getMessages = async (req, res) => {
  try {
    const { roomId } = req.params;
    const { limit = 50, before } = req.query;

    if (!roomId) {
      return res.status(400).json({ error: 'Room ID is required' });
    }

    let query = { roomId };
    if (before) {
      query.createdAt = { $lt: new Date(before) };
    }

    const messages = await Message.find(query)
      .sort({ createdAt: 1 })
      .limit(parseInt(limit))
      .lean();

    res.json({
      success: true,
      messages
    });
  } catch (error) {
    console.error('Error getting messages:', error);
    res.status(500).json({ error: 'Failed to get messages' });
  }
};
