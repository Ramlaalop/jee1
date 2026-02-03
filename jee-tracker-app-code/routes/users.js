const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get current user profile
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Update profile
router.put('/profile', auth, async (req, res) => {
  try {
    const { displayName, bio, targetExam, targetCollege, avatar } = req.body;
    
    const user = await User.findById(req.user.userId);
    if (!user) return res.status(404).json({ msg: 'User not found' });

    if (displayName) user.displayName = displayName;
    if (bio) user.bio = bio;
    if (targetExam) user.targetExam = targetExam;
    if (targetCollege) user.targetCollege = targetCollege;
    if (avatar) user.avatar = avatar;

    await user.save();
    res.json(user);
  } catch (error) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Get Activity Feed (Mocked or from DB if we had Activity model)
router.get('/activity-feed', auth, async (req, res) => {
  try {
    // Return dummy data or fetch from Activity collection
    const activities = [
        { user: 'Rahul', action: 'started studying Physics', time: '2m ago', avatar: '👨‍🔬' },
        { user: 'Priya', action: 'completed "Complex Numbers"', time: '15m ago', avatar: '👩‍🏫' },
        { user: 'Amit', action: 'reached Level 4', time: '1h ago', avatar: '🧘‍♂️' }
    ];
    res.json(activities);
  } catch (error) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
