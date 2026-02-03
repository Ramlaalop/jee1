import React, { useState } from 'react';
import { Award, Lock, Star, Zap, Users, Flame } from 'lucide-react';
import { cn } from '../utils/cn';

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: any;
  category: 'study' | 'tasks' | 'social' | 'streak';
  unlocked: boolean;
  progress: number;
  total: number;
  xp: number;
}

const Achievements = () => {
  const [filter, setFilter] = useState('all');

  const achievements: Achievement[] = [
    { id: '1', name: 'First Steps', description: 'Complete your first study session', icon: Star, category: 'study', unlocked: true, progress: 1, total: 1, xp: 50 },
    { id: '2', name: 'Night Owl', description: 'Study after 10 PM', icon: Zap, category: 'study', unlocked: true, progress: 1, total: 1, xp: 100 },
    { id: '3', name: 'Task Master', description: 'Complete 100 tasks', icon: Award, category: 'tasks', unlocked: false, progress: 42, total: 100, xp: 500 },
    { id: '4', name: 'Social Butterfly', description: 'Send 100 messages', icon: Users, category: 'social', unlocked: false, progress: 85, total: 100, xp: 200 },
    { id: '5', name: 'Unstoppable', description: 'Reach a 7 day streak', icon: Flame, category: 'streak', unlocked: true, progress: 7, total: 7, xp: 300 },
    { id: '6', name: 'Century Club', description: 'Study for 100 hours', icon: Star, category: 'study', unlocked: false, progress: 45, total: 100, xp: 1000 },
  ];

  const filteredAchievements = filter === 'all' 
    ? achievements 
    : achievements.filter(a => a.category === filter);

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'study', label: 'Study' },
    { id: 'tasks', label: 'Tasks' },
    { id: 'social', label: 'Social' },
    { id: 'streak', label: 'Streaks' },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Achievements</h1>
        <p className="text-slate-500">Unlock badges and earn XP!</p>
      </div>

      <div className="flex justify-center gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-colors",
              filter === cat.id 
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none" 
                : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAchievements.map((achievement) => (
          <div 
            key={achievement.id}
            className={cn(
              "relative bg-white dark:bg-slate-800 p-6 rounded-xl border transition-all hover:scale-[1.02]",
              achievement.unlocked 
                ? "border-indigo-100 dark:border-indigo-900/30 shadow-sm" 
                : "border-slate-200 dark:border-slate-700 opacity-70 grayscale-[0.5]"
            )}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={cn(
                "p-3 rounded-xl",
                achievement.unlocked ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400" : "bg-slate-100 text-slate-400 dark:bg-slate-700"
              )}>
                <achievement.icon size={24} />
              </div>
              <div className="text-xs font-bold text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded-full">
                {achievement.xp} XP
              </div>
            </div>

            <h3 className="font-bold text-slate-800 dark:text-white mb-1">{achievement.name}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 h-10">{achievement.description}</p>

            <div className="space-y-1">
              <div className="flex justify-between text-xs text-slate-500 font-medium">
                <span>Progress</span>
                <span>{achievement.progress} / {achievement.total}</span>
              </div>
              <div className="h-2 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div 
                  className={cn("h-full rounded-full transition-all duration-1000", achievement.unlocked ? "bg-green-500" : "bg-indigo-500")}
                  style={{ width: `${(achievement.progress / achievement.total) * 100}%` }}
                ></div>
              </div>
            </div>

            {!achievement.unlocked && (
               <div className="absolute inset-0 flex items-center justify-center bg-white/10 backdrop-blur-[1px] rounded-xl pointer-events-none">
                   <Lock className="text-slate-400 opacity-20" size={64} />
               </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Achievements;
