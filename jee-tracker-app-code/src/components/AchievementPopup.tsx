import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { socketService } from '../utils/socket';
import { Award } from 'lucide-react';

interface Achievement {
  name: string;
  xpReward: number;
}

const AchievementPopup = () => {
  const [achievement, setAchievement] = useState<Achievement | null>(null);

  useEffect(() => {
    socketService.on('user-achievement-unlocked', (data) => {
      setAchievement(data);
      setTimeout(() => setAchievement(null), 5000);
    });

    return () => {
      socketService.off('user-achievement-unlocked');
    };
  }, []);

  return (
    <AnimatePresence>
      {achievement && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.8 }}
          className="fixed bottom-8 right-8 z-50 bg-gradient-to-r from-yellow-400 to-orange-500 p-1 rounded-2xl shadow-2xl"
        >
          <div className="bg-white dark:bg-slate-900 rounded-xl p-4 flex items-center gap-4 min-w-[300px]">
            <div className="bg-yellow-100 dark:bg-yellow-900/30 p-3 rounded-full text-yellow-600 dark:text-yellow-400">
              <Award size={32} />
            </div>
            <div>
              <p className="text-xs font-bold text-yellow-600 dark:text-yellow-500 uppercase tracking-wider">Achievement Unlocked!</p>
              <h3 className="font-bold text-slate-800 dark:text-white text-lg">{achievement.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">+{achievement.xpReward} XP</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AchievementPopup;
