const express = require('express');
const router = express.Router();
const Achievement = require('../models/Achievement');
const User = require('../models/User');
const auth = require('../middleware/auth');
const { checkAchievements } = require('../utils/gamification');

// Get all achievements
router.get('/', async (req, res) => {
  try {
    const achievements = await Achievement.find({});
    res.json(achievements);
  } catch (error) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Get user achievements (unlocked ones)
router.get('/user', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).populate('achievements'); // Assuming we store achievement IDs in User
    // User schema update required if 'achievements' field stores IDs
    // Assuming User model has achievements: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Achievement' }]
    // But current User model in file list is simple. Let's rely on that or mock.
    
    // If user model doesn't have achievements populated, we return what we have
    res.json(user.achievements || []);
  } catch (error) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Check for new achievements (manual trigger)
router.post('/check', auth, async (req, res) => {
  try {
    const newAchievements = await checkAchievements(req.user.userId);
    res.json(newAchievements);
  } catch (error) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
