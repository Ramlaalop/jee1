import React from 'react';
import { Trophy, Medal, Crown } from 'lucide-react';
import { cn } from '../utils/cn';

const Leaderboard = () => {
  const leaders = [
    { rank: 1, name: 'Siddharth', xp: 25400, level: 9, hours: 145, avatar: '👑' },
    { rank: 2, name: 'Anjali', xp: 23100, level: 8, hours: 132, avatar: '👩‍💻' },
    { rank: 3, name: 'Rohan', xp: 21500, level: 8, hours: 128, avatar: '👨‍🚀' },
    { rank: 4, name: 'Vikram', xp: 19800, level: 7, hours: 110, avatar: '🦸‍♂️' },
    { rank: 5, name: 'Neha', xp: 18200, level: 7, hours: 105, avatar: '🧝‍♀️' },
    { rank: 6, name: 'Arjun', xp: 16500, level: 6, hours: 98, avatar: '🧙‍♂️' },
    { rank: 7, name: 'Pooja', xp: 15400, level: 6, hours: 92, avatar: '🧛‍♀️' },
    { rank: 42, name: 'You', xp: 5240, level: 5, hours: 45, avatar: '👨‍🎓', isMe: true },
  ];

  return (
    <div className="space-y-6">
       <div className="text-center space-y-2 mb-8">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center justify-center gap-3">
          <Trophy className="text-yellow-500" size={32} />
          Leaderboard
        </h1>
        <p className="text-slate-500">Compete with the best to become the best!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
         {/* Top 3 Cards */}
         {[leaders[1], leaders[0], leaders[2]].map((leader, idx) => (
             <div key={leader.rank} className={cn(
                 "relative flex flex-col items-center p-6 rounded-2xl shadow-lg border",
                 idx === 1 ? "bg-gradient-to-b from-yellow-50 to-white dark:from-yellow-900/20 dark:to-slate-800 border-yellow-200 dark:border-yellow-700 md:-mt-8 z-10" : "bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700"
             )}>
                 {idx === 1 && <Crown className="absolute -top-6 text-yellow-500 drop-shadow-lg" size={48} />}
                 <div className="relative">
                    <div className="text-4xl mb-2">{leader.avatar}</div>
                    <div className={cn(
                        "absolute -bottom-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center font-bold text-white shadow-md border-2 border-white dark:border-slate-800",
                        idx === 1 ? "bg-yellow-500" : idx === 0 ? "bg-slate-400" : "bg-orange-500"
                    )}>
                        {leader.rank}
                    </div>
                 </div>
                 <h3 className="text-lg font-bold text-slate-800 dark:text-white mt-4">{leader.name}</h3>
                 <p className="text-sm text-slate-500 font-medium">Level {leader.level}</p>
                 <div className="mt-4 text-center">
                     <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{leader.xp.toLocaleString()}</p>
                     <p className="text-xs text-slate-400 uppercase tracking-wider font-bold">XP Earned</p>
                 </div>
             </div>
         ))}
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="grid grid-cols-12 gap-4 p-4 border-b border-slate-100 dark:border-slate-700 text-xs font-bold text-slate-500 uppercase tracking-wider">
            <div className="col-span-1 text-center">Rank</div>
            <div className="col-span-5 md:col-span-6">Student</div>
            <div className="col-span-2 text-center">Level</div>
            <div className="col-span-2 text-center">Hours</div>
            <div className="col-span-2 text-right">XP</div>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-700">
            {leaders.slice(3).map((leader) => (
                <div key={leader.rank} className={cn(
                    "grid grid-cols-12 gap-4 p-4 items-center hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors",
                    leader.isMe && "bg-indigo-50 dark:bg-indigo-900/20"
                )}>
                    <div className="col-span-1 text-center font-bold text-slate-600 dark:text-slate-400">
                        #{leader.rank}
                    </div>
                    <div className="col-span-5 md:col-span-6 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-sm">
                            {leader.avatar}
                        </div>
                        <span className={cn("font-medium", leader.isMe ? "text-indigo-600 dark:text-indigo-400" : "text-slate-800 dark:text-white")}>
                            {leader.name} {leader.isMe && "(You)"}
                        </span>
                    </div>
                    <div className="col-span-2 text-center text-sm text-slate-600 dark:text-slate-400">
                        {leader.level}
                    </div>
                    <div className="col-span-2 text-center text-sm text-slate-600 dark:text-slate-400">
                        {leader.hours}h
                    </div>
                    <div className="col-span-2 text-right font-bold text-slate-800 dark:text-white">
                        {leader.xp.toLocaleString()}
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
