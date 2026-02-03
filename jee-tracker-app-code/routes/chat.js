const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const auth = require('../middleware/auth');

// Get messages for a squad (default global or specific)
router.get('/messages', auth, async (req, res) => {
  try {
    const { squadId } = req.query;
    const query = squadId ? { squadId } : {}; // If no squadId, maybe return nothing or a default lobby
    
    // Limit to last 50 messages
    const messages = await Message.find(query)
      .sort({ createdAt: -1 })
      .limit(50);
      
    res.json(messages.reverse());
  } catch (error) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Send a message (also handled via socket, but REST endpoint for persistence/backup)
router.post('/send', auth, async (req, res) => {
  try {
    const { squadId, content, messageType } = req.body;
    const user = req.user; // Assuming auth middleware adds user info including username/avatar?
    // We might need to fetch user details if not fully in token
    const User = require('../models/User');
    const userDetails = await User.findById(user.userId);

    const message = new Message({
      squadId: squadId || 'global',
      userId: user.userId,
      username: userDetails.username,
      avatar: userDetails.avatar,
      content,
      messageType: messageType || 'text'
    });

    await message.save();
    res.json(message);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
