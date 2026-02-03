const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// Middleware to verify token would go here
const auth = (req, res, next) => {
    // Placeholder for auth middleware
    next();
};

router.get('/', auth, async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user?.userId });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const task = new Task({ ...req.body, userId: req.user?.userId });
    await task.save();
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
