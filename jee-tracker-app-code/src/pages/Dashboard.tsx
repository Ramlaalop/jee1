import React from 'react';
import { 
  Flame, 
  Clock, 
  Target, 
  TrendingUp,
  MoreHorizontal,
  PlayCircle,
  Plus
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();

  const stats = [
    { label: 'Study Hours', value: '4.5h', icon: Clock, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/20' },
    { label: 'Tasks Done', value: '8/12', icon: Target, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-900/20' },
    { label: 'Streak', value: `${user?.streak || 0} Days`, icon: Flame, color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-900/20' },
    { label: 'Rank', value: `#${user?.rank || '-'}`, icon: TrendingUp, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-900/20' },
  ];

  const activities = [
    { user: 'Rahul', action: 'started studying Physics', time: '2m ago', avatar: '👨‍🔬' },
    { user: 'Priya', action: 'completed "Complex Numbers"', time: '15m ago', avatar: '👩‍🏫' },
    { user: 'Amit', action: 'reached Level 4', time: '1h ago', avatar: '🧘‍♂️' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
            Welcome back, {user?.displayName}! 👋
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            "Success is the sum of small efforts, repeated day in and day out."
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors shadow-lg shadow-indigo-200 dark:shadow-none">
            <PlayCircle size={18} />
            Start Session
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-700 dark:text-white rounded-lg font-medium transition-colors">
            <Plus size={18} />
            Add Task
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{stat.label}</p>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white mt-1">{stat.value}</h3>
              </div>
              <div className={`p-2 rounded-lg ${stat.bg} ${stat.color}`}>
                <stat.icon size={20} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Feed */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-800 dark:text-white">Squad Activity</h2>
            <button className="text-slate-400 hover:text-slate-600">
              <MoreHorizontal size={20} />
            </button>
          </div>
          <div className="space-y-6">
            {activities.map((activity, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="text-2xl bg-slate-100 dark:bg-slate-700 p-2 rounded-full h-10 w-10 flex items-center justify-center">
                  {activity.avatar}
                </div>
                <div className="flex-1">
                  <p className="text-slate-800 dark:text-white font-medium">
                    <span className="font-bold">{activity.user}</span> {activity.action}
                  </p>
                  <span className="text-xs text-slate-400 mt-1 block">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mini Leaderboard */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-800 dark:text-white">Top Students</h2>
            <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">Weekly</span>
          </div>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((rank) => (
              <div key={rank} className="flex items-center gap-3">
                <span className={`w-6 text-center font-bold ${
                  rank === 1 ? 'text-yellow-500' : 
                  rank === 2 ? 'text-slate-400' : 
                  rank === 3 ? 'text-orange-500' : 'text-slate-400'
                }`}>{rank}</span>
                <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center text-xs">
                  User
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-800 dark:text-white">Student {rank}</p>
                </div>
                <span className="text-xs font-bold text-indigo-600">{1000 - rank * 50} XP</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
