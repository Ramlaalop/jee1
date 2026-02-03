const mongoose = require('mongoose');

const studySessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  subject: {
    type: String,
    required: true
  },
  chapter: {
    type: String
  },
  duration: {
    type: Number, // in minutes
    required: true
  },
  timerType: {
    type: String,
    enum: ['pomodoro', 'custom', 'deep-focus'],
    default: 'pomodoro'
  },
  notes: {
    type: String
  },
  xpEarned: {
    type: Number,
    default: 0
  },
  startTime: {
    type: Date,
    required: true
  },
  endTime: {
    type: Date
  },
  completed: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

module.exports = mongoose.model('StudySession', studySessionSchema);
