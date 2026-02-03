const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Get leaderboard sorted by XP (All time)
router.get('/all-time', async (req, res) => {
  try {
    const users = await User.find({})
      .select('username avatar xp level')
      .sort({ xp: -1 })
      .limit(20);
    res.json(users);
  } catch (error) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Since we are not tracking daily/weekly XP in User model specifically efficiently, 
// we would typically use an aggregation on StudySessions or have separate stats collection.
// For simplicity in this iteration, we'll return the same for now or mock it.

router.get('/daily', async (req, res) => {
    // Mock or implement aggregation if time permits
    // For now, same as all-time
    try {
        const users = await User.find({})
          .select('username avatar xp level')
          .sort({ xp: -1 })
          .limit(20);
        res.json(users);
      } catch (error) {
        res.status(500).json({ msg: 'Server error' });
      }
});

router.get('/weekly', async (req, res) => {
    try {
        const users = await User.find({})
          .select('username avatar xp level')
          .sort({ xp: -1 })
          .limit(20);
        res.json(users);
      } catch (error) {
        res.status(500).json({ msg: 'Server error' });
      }
});

router.get('/monthly', async (req, res) => {
    try {
        const users = await User.find({})
          .select('username avatar xp level')
          .sort({ xp: -1 })
          .limit(20);
        res.json(users);
      } catch (error) {
        res.status(500).json({ msg: 'Server error' });
      }
});

module.exports = router;
