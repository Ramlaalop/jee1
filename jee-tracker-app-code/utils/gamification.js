const User = require('../models/User');
const Achievement = require('../models/Achievement');

// Calculate XP based on study duration and other factors
const calculateXP = (minutes, type = 'study') => {
  let xp = 0;
  if (type === 'study') {
    // 10 XP per 10 minutes
    xp = Math.floor(minutes / 10) * 10;
  } else if (type === 'task') {
    // Fixed XP for tasks
    xp = 25;
  }
  return xp;
};

// Calculate Level based on Total XP
// Level 1: 0-500, Level 2: 500-1500, etc.
const calculateLevel = (totalXP) => {
  const levels = [
    { level: 1, xp: 0 },
    { level: 2, xp: 500 },
    { level: 3, xp: 1500 },
    { level: 4, xp: 3000 },
    { level: 5, xp: 5000 },
    { level: 6, xp: 8000 },
    { level: 7, xp: 12000 },
    { level: 8, xp: 17000 },
    { level: 9, xp: 25000 },
    { level: 10, xp: 35000 }
  ];

  for (let i = levels.length - 1; i >= 0; i--) {
    if (totalXP >= levels[i].xp) {
      return levels[i].level;
    }
  }
  return 1;
};

// Check for new achievements
const checkAchievements = async (userId) => {
  const user = await User.findById(userId);
  if (!user) return [];

  const achievements = await Achievement.find({});
  const newAchievements = [];

  // This is a simplified check. In a real app, you'd check specific conditions
  // For now, we'll just check study hours and tasks count if we had them tracked in User model
  
  // Example: Check for "First Steps" (Study for > 0 hours)
  // Assuming we track stats in user model
  
  return newAchievements;
};

// Update user streak
const updateStreak = async (userId) => {
  const user = await User.findById(userId);
  if (!user) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const lastStudy = user.lastStudyDate ? new Date(user.lastStudyDate) : null;
  
  if (lastStudy) {
    lastStudy.setHours(0, 0, 0, 0);
    const diffTime = Math.abs(today - lastStudy);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      user.currentStreak += 1;
    } else if (diffDays > 1) {
      user.currentStreak = 1; // Reset streak if missed a day
    }
    // If diffDays === 0, already studied today, keep streak
  } else {
    user.currentStreak = 1;
  }
  
  user.lastStudyDate = new Date();
  await user.save();
  return user.currentStreak;
};

module.exports = {
  calculateXP,
  calculateLevel,
  checkAchievements,
  updateStreak
};
