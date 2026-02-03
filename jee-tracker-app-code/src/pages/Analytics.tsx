import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';

const Analytics = () => {
  const weeklyData = [
    { name: 'Mon', hours: 4 },
    { name: 'Tue', hours: 6 },
    { name: 'Wed', hours: 5 },
    { name: 'Thu', hours: 8 },
    { name: 'Fri', hours: 3 },
    { name: 'Sat', hours: 9 },
    { name: 'Sun', hours: 7 },
  ];

  const subjectData = [
    { name: 'Physics', value: 35, color: '#3B82F6' },
    { name: 'Chemistry', value: 30, color: '#8B5CF6' },
    { name: 'Mathematics', value: 35, color: '#F97316' },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Performance Analytics</h1>
        <p className="text-slate-500">Analyze your study habits and improve.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weekly Study Hours */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">Weekly Study Hours</h3>
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklyData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8'}} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8'}} />
                        <Tooltip 
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            cursor={{ fill: 'transparent' }}
                        />
                        <Bar dataKey="hours" fill="#6366F1" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>

        {/* Subject Distribution */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">Subject Distribution</h3>
            <div className="h-64 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={subjectData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {subjectData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-6 mt-4">
                {subjectData.map((subject, index) => (
                    <div key={index} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: subject.color }}></div>
                        <span className="text-sm text-slate-600 dark:text-slate-400">{subject.name}</span>
                    </div>
                ))}
            </div>
        </div>

        {/* Productivity Heatmap (Mock) */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
             <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">Productivity Heatmap</h3>
             <div className="flex flex-wrap gap-2 justify-center">
                 {Array.from({ length: 365 }).map((_, i) => {
                     const intensity = Math.random() > 0.7 ? Math.floor(Math.random() * 4) + 1 : 0;
                     const colors = [
                         'bg-slate-100 dark:bg-slate-700',
                         'bg-indigo-200 dark:bg-indigo-900',
                         'bg-indigo-400 dark:bg-indigo-700',
                         'bg-indigo-600 dark:bg-indigo-500',
                         'bg-indigo-800 dark:bg-indigo-300'
                     ];
                     return (
                         <div 
                            key={i} 
                            className={`w-3 h-3 rounded-sm ${colors[intensity]}`} 
                            title={`Day ${i+1}: ${intensity * 2} hours`}
                         ></div>
                     );
                 })}
             </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
