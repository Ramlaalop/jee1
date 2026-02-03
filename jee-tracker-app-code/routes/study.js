const express = require('express');
const router = express.Router();
const StudySession = require('../models/StudySession');
const User = require('../models/User');
const auth = require('../middleware/auth');
const { calculateXP, calculateLevel, updateStreak } = require('../utils/gamification');

// Start a study session
router.post('/start', auth, async (req, res) => {
  try {
    const { subject, chapter, timerType, duration, notes } = req.body;
    
    const session = new StudySession({
      userId: req.user.userId,
      subject,
      chapter,
      timerType,
      duration,
      notes,
      startTime: new Date()
    });

    await session.save();
    res.json(session);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: 'Server error' });
  }
});

// End a study session
router.put('/end/:id', auth, async (req, res) => {
  try {
    const session = await StudySession.findById(req.params.id);
    if (!session) return res.status(404).json({ msg: 'Session not found' });
    
    if (session.userId.toString() !== req.user.userId) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    session.endTime = new Date();
    session.completed = true;
    
    // Calculate actual duration in minutes
    const durationMinutes = Math.round((session.endTime - session.startTime) / 1000 / 60);
    
    // Calculate XP
    const xpEarned = calculateXP(durationMinutes, 'study');
    session.xpEarned = xpEarned;
    
    await session.save();

    // Update User Stats
    const user = await User.findById(req.user.userId);
    user.xp += xpEarned;
    user.level = calculateLevel(user.xp);
    // update total study hours? Assuming we track it on user or calculate it dynamically
    // user.totalStudyHours += durationMinutes / 60; 
    
    await updateStreak(req.user.userId);
    await user.save();

    res.json({ session, userXP: user.xp, userLevel: user.level });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: 'Server error' });
  }
});

// Get all sessions
router.get('/sessions', auth, async (req, res) => {
  try {
    const sessions = await StudySession.find({ userId: req.user.userId }).sort({ startTime: -1 });
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Get stats
router.get('/stats', auth, async (req, res) => {
  try {
    const sessions = await StudySession.find({ userId: req.user.userId, completed: true });
    
    const totalMinutes = sessions.reduce((acc, curr) => acc + (curr.duration || 0), 0);
    const totalHours = (totalMinutes / 60).toFixed(1);
    
    res.json({
      totalSessions: sessions.length,
      totalHours,
      sessions
    });
  } catch (error) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
