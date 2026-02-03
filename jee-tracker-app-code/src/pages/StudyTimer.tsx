import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Coffee, Brain, Monitor } from 'lucide-react';
import { cn } from '../utils/cn';

type TimerMode = 'pomodoro' | 'shortBreak' | 'longBreak';

const StudyTimer = () => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<TimerMode>('pomodoro');
  const [subject, setSubject] = useState('Physics');

  const timerRef = useRef<number | null>(null);

  const modes = {
    pomodoro: { label: 'Focus', time: 25 * 60, color: 'text-indigo-600', icon: Brain },
    shortBreak: { label: 'Short Break', time: 5 * 60, color: 'text-green-600', icon: Coffee },
    longBreak: { label: 'Long Break', time: 15 * 60, color: 'text-blue-600', icon: Monitor },
  };

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (timerRef.current) clearInterval(timerRef.current);
      // Play sound or notification here
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(modes[mode].time);
  };

  const changeMode = (newMode: TimerMode) => {
    setMode(newMode);
    setIsActive(false);
    setTimeLeft(modes[newMode].time);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((modes[mode].time - timeLeft) / modes[mode].time) * 100;

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold text-slate-800 dark:text-white">Study Timer</h1>
        <p className="text-slate-500">Stay focused and crush your goals!</p>
      </div>

      <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-700 w-full max-w-md">
        {/* Mode Selector */}
        <div className="flex bg-slate-100 dark:bg-slate-700 p-1 rounded-xl mb-8">
          {(Object.keys(modes) as TimerMode[]).map((m) => (
            <button
              key={m}
              onClick={() => changeMode(m)}
              className={cn(
                "flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200",
                mode === m 
                  ? "bg-white dark:bg-slate-600 text-slate-800 dark:text-white shadow-sm" 
                  : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              )}
            >
              {modes[m].label}
            </button>
          ))}
        </div>

        {/* Timer Display */}
        <div className="relative w-64 h-64 mx-auto mb-8 flex items-center justify-center">
          {/* Circular Progress (Simplified with SVG) */}
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="128"
              cy="128"
              r="120"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              className="text-slate-100 dark:text-slate-700"
            />
            <circle
              cx="128"
              cy="128"
              r="120"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 120}
              strokeDashoffset={2 * Math.PI * 120 * (1 - progress / 100)}
              className={cn("transition-all duration-1000 ease-linear", modes[mode].color)}
            />
          </svg>
          <div className="absolute flex flex-col items-center">
             <div className={cn("mb-2 p-2 rounded-full bg-opacity-10", modes[mode].color.replace('text-', 'bg-'))}>
                {React.createElement(modes[mode].icon, { size: 24, className: modes[mode].color })}
             </div>
             <span className="text-6xl font-bold text-slate-800 dark:text-white font-mono">
               {formatTime(timeLeft)}
             </span>
             <span className="text-slate-500 mt-2 font-medium">
               {isActive ? 'Stay Focused' : 'Ready?'}
             </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center items-center gap-6">
          <button 
            onClick={resetTimer}
            className="p-4 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
          >
            <RotateCcw size={24} />
          </button>
          
          <button 
            onClick={toggleTimer}
            className={cn(
              "p-6 rounded-full text-white shadow-lg transition-transform active:scale-95",
              isActive ? "bg-amber-500 hover:bg-amber-600" : "bg-indigo-600 hover:bg-indigo-700"
            )}
          >
            {isActive ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
          </button>
        </div>

        {/* Subject Select */}
        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
           <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Subject</label>
           <select 
             value={subject}
             onChange={(e) => setSubject(e.target.value)}
             className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-slate-800 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
           >
             <option>Physics</option>
             <option>Chemistry</option>
             <option>Mathematics</option>
           </select>
        </div>
      </div>
    </div>
  );
};

export default StudyTimer;
