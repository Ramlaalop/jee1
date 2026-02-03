import React from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus } from 'lucide-react';

const Planner = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const timeSlots = Array.from({ length: 14 }, (_, i) => i + 6); // 6 AM to 8 PM

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
         <div>
            <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Weekly Planner</h1>
            <p className="text-slate-500">Plan your success, hour by hour.</p>
         </div>
         <div className="flex items-center gap-4">
             <div className="flex items-center bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 p-1">
                 <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded"><ChevronLeft size={20} /></button>
                 <span className="px-4 font-medium text-slate-800 dark:text-white">Oct 23 - Oct 29</span>
                 <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded"><ChevronRight size={20} /></button>
             </div>
             <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors shadow-lg shadow-indigo-200 dark:shadow-none">
                <Plus size={18} />
                Add Event
             </button>
         </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-x-auto">
        <div className="min-w-[800px]">
            {/* Header */}
            <div className="grid grid-cols-8 border-b border-slate-200 dark:border-slate-700">
                <div className="p-4 border-r border-slate-200 dark:border-slate-700"></div>
                {days.map(day => (
                    <div key={day} className="p-4 text-center border-r border-slate-200 dark:border-slate-700 last:border-r-0">
                        <span className="text-sm font-bold text-slate-600 dark:text-slate-400 uppercase">{day}</span>
                    </div>
                ))}
            </div>
            
            {/* Grid */}
            <div className="divide-y divide-slate-100 dark:divide-slate-700">
                {timeSlots.map(time => (
                    <div key={time} className="grid grid-cols-8 h-20">
                        <div className="p-2 border-r border-slate-200 dark:border-slate-700 text-xs text-slate-400 text-right pr-4">
                            {time > 12 ? `${time - 12} PM` : `${time} AM`}
                        </div>
                        {days.map((day, idx) => (
                            <div key={`${day}-${time}`} className="relative border-r border-slate-100 dark:border-slate-700/50 last:border-r-0 group hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                                {idx === 1 && time === 9 && (
                                    <div className="absolute inset-1 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded p-1 text-xs border-l-4 border-blue-500 overflow-hidden">
                                        <strong>Physics Class</strong>
                                    </div>
                                )}
                                {idx === 3 && time === 14 && (
                                    <div className="absolute inset-1 bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 rounded p-1 text-xs border-l-4 border-purple-500 overflow-hidden">
                                        <strong>Mock Test</strong>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Planner;
