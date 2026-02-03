import React, { useState } from 'react';
import { 
  Plus, 
  Calendar, 
  CheckCircle2, 
  Circle, 
  Trash2, 
  Clock,
  Filter
} from 'lucide-react';
import { cn } from '../utils/cn';

interface Task {
  id: string;
  title: string;
  subject: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Pending' | 'Completed';
  dueDate: string;
}

const Tasks = () => {
  const [filter, setFilter] = useState<'All' | 'Pending' | 'Completed'>('All');
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Solve HC Verma Chapter 3', subject: 'Physics', priority: 'High', status: 'Pending', dueDate: 'Today' },
    { id: '2', title: 'Chemical Bonding Notes Revision', subject: 'Chemistry', priority: 'Medium', status: 'Pending', dueDate: 'Tomorrow' },
    { id: '3', title: 'Integration Practice Problems', subject: 'Mathematics', priority: 'Low', status: 'Completed', dueDate: 'Yesterday' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', subject: 'Physics', priority: 'Medium', dueDate: '' });

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: t.status === 'Pending' ? 'Completed' : 'Pending' } : t));
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    const task: Task = {
      id: Date.now().toString(),
      title: newTask.title,
      subject: newTask.subject,
      priority: newTask.priority as 'High' | 'Medium' | 'Low',
      status: 'Pending',
      dueDate: newTask.dueDate || 'No Date'
    };
    setTasks([...tasks, task]);
    setIsModalOpen(false);
    setNewTask({ title: '', subject: 'Physics', priority: 'Medium', dueDate: '' });
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const filteredTasks = tasks.filter(t => filter === 'All' || t.status === filter);

  const getPriorityColor = (p: string) => {
    switch (p) {
      case 'High': return 'text-red-500 bg-red-50 dark:bg-red-900/20';
      case 'Medium': return 'text-orange-500 bg-orange-50 dark:bg-orange-900/20';
      case 'Low': return 'text-green-500 bg-green-50 dark:bg-green-900/20';
      default: return 'text-slate-500';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Task Manager</h1>
          <p className="text-slate-500 mt-1">Organize your study schedule efficiently.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors shadow-lg shadow-indigo-200 dark:shadow-none"
        >
          <Plus size={18} />
          New Task
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {['All', 'Pending', 'Completed'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors",
              filter === f 
                ? "bg-slate-800 text-white dark:bg-white dark:text-slate-900" 
                : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
            <p className="text-slate-500">No tasks found for this filter.</p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <div 
              key={task.id}
              className={cn(
                "group flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-xl border transition-all hover:shadow-md",
                task.status === 'Completed' ? "border-slate-100 dark:border-slate-800 opacity-75" : "border-slate-200 dark:border-slate-700"
              )}
            >
              <button 
                onClick={() => toggleTask(task.id)}
                className={cn(
                  "flex-shrink-0 transition-colors",
                  task.status === 'Completed' ? "text-green-500" : "text-slate-300 hover:text-slate-400"
                )}
              >
                {task.status === 'Completed' ? <CheckCircle2 size={24} /> : <Circle size={24} />}
              </button>

              <div className="flex-1 min-w-0">
                <h3 className={cn(
                  "font-medium text-slate-800 dark:text-white truncate",
                  task.status === 'Completed' && "line-through text-slate-400"
                )}>
                  {task.title}
                </h3>
                <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                     <span className={cn("w-2 h-2 rounded-full", 
                       task.subject === 'Physics' ? 'bg-blue-500' :
                       task.subject === 'Chemistry' ? 'bg-purple-500' : 'bg-orange-500'
                     )}></span>
                     {task.subject}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    {task.dueDate}
                  </span>
                </div>
              </div>

              <span className={cn(
                "px-2.5 py-1 rounded-full text-xs font-semibold",
                getPriorityColor(task.priority)
              )}>
                {task.priority}
              </span>

              <button 
                onClick={() => deleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 p-2 text-slate-400 hover:text-red-500 transition-all"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Add Task Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl">
            <h2 className="text-xl font-bold mb-4 text-slate-800 dark:text-white">Add New Task</h2>
            <form onSubmit={addTask} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Title</label>
                <input 
                  type="text" 
                  required
                  value={newTask.title}
                  onChange={e => setNewTask({...newTask, title: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="e.g. Solve 50 questions"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Subject</label>
                  <select 
                    value={newTask.subject}
                    onChange={e => setNewTask({...newTask, subject: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option>Physics</option>
                    <option>Chemistry</option>
                    <option>Mathematics</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Priority</label>
                  <select 
                    value={newTask.priority}
                    onChange={e => setNewTask({...newTask, priority: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Due Date</label>
                <input 
                  type="date" 
                  value={newTask.dueDate}
                  onChange={e => setNewTask({...newTask, dueDate: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-medium"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium"
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;
