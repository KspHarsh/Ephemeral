const express = require('express');
const router = express.Router();
const roomController = require('../controllers/roomController');

// POST /api/rooms - Create a new room
router.post('/', roomController.createRoom);

// GET /api/rooms/:roomId - Get room details
router.get('/:roomId', roomController.getRoom);

// GET /api/rooms/:roomId/messages - Get messages for a room
router.get('/:roomId/messages', roomController.getMessages);

module.exports = router;
