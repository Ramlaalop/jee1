import React, { useEffect, useState } from 'react';
import { socketService } from '../utils/socket';

interface Activity {
  id: string;
  user: string;
  action: string;
  time: string;
  avatar: string;
}

const ActivityFeed = () => {
  const [activities, setActivities] = useState<Activity[]>([
     { id: '1', user: 'Rahul', action: 'started studying Physics', time: '2m ago', avatar: '👨‍🔬' },
     { id: '2', user: 'Priya', action: 'completed "Complex Numbers"', time: '15m ago', avatar: '👩‍🏫' },
  ]);

  useEffect(() => {
    socketService.on('user-started-studying', (data) => {
      addActivity(data.username, `started studying ${data.subject}`, '👨‍🎓');
    });

    socketService.on('user-completed-task', (data) => {
      addActivity(data.username, `completed task: ${data.taskTitle}`, '🏆');
    });

    return () => {
      socketService.off('user-started-studying');
      socketService.off('user-completed-task');
    };
  }, []);

  const addActivity = (user: string, action: string, avatar: string) => {
    const newActivity: Activity = {
      id: Date.now().toString(),
      user,
      action,
      time: 'Just now',
      avatar
    };
    setActivities(prev => [newActivity, ...prev].slice(0, 10));
  };

  return (
    <div className="space-y-6">
      {activities.map((activity) => (
        <div key={activity.id} className="flex items-start gap-4 animate-fade-in">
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
  );
};

export default ActivityFeed;
