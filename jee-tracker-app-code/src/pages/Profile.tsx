import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Camera, Mail, School, Book, Award, Settings, Bell, Moon } from 'lucide-react';
import { cn } from '../utils/cn';

const Profile = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    displayName: user?.displayName || '',
    bio: 'JEE Aspirant | Physics Lover | Aiming for IIT Bombay',
    targetExam: 'JEE Advanced 2024',
    targetCollege: 'IIT Bombay',
  });

  const avatars = ['👨‍🎓', '👩‍🎓', '👨‍🏫', '👩‍🏫', '👨‍🔬', '👩‍🔬', '👨‍🚀', '👩‍🚀', '🦸‍♂️', '🦸‍♀️'];
  const [selectedAvatar, setSelectedAvatar] = useState(user?.avatar || avatars[0]);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
       {/* Header Card */}
       <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
           <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
           <div className="px-8 pb-8">
               <div className="relative flex justify-between items-end -mt-12 mb-6">
                   <div className="flex items-end gap-6">
                       <div className="relative group">
                           <div className="w-24 h-24 rounded-2xl bg-white dark:bg-slate-800 p-1 shadow-lg">
                               <div className="w-full h-full bg-slate-100 dark:bg-slate-700 rounded-xl flex items-center justify-center text-5xl">
                                   {selectedAvatar}
                               </div>
                           </div>
                           <button className="absolute bottom-0 right-0 p-2 bg-indigo-600 text-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                               <Camera size={16} />
                           </button>
                       </div>
                       <div className="mb-2">
                           <h1 className="text-2xl font-bold text-slate-800 dark:text-white">{user?.displayName}</h1>
                           <p className="text-slate-500 dark:text-slate-400">Level {user?.level} • {user?.xp} XP</p>
                       </div>
                   </div>
                   <button 
                     onClick={() => setIsEditing(!isEditing)}
                     className="px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg font-medium text-slate-700 dark:text-white hover:bg-slate-50 transition-colors"
                   >
                       {isEditing ? 'Save Changes' : 'Edit Profile'}
                   </button>
               </div>

               {/* Tabs */}
               <div className="flex gap-6 border-b border-slate-200 dark:border-slate-700">
                   {['Overview', 'Achievements', 'Settings'].map((tab) => (
                       <button
                         key={tab}
                         onClick={() => setActiveTab(tab.toLowerCase())}
                         className={cn(
                             "pb-4 font-medium transition-colors relative",
                             activeTab === tab.toLowerCase() 
                               ? "text-indigo-600 dark:text-indigo-400" 
                               : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                         )}
                       >
                           {tab}
                           {activeTab === tab.toLowerCase() && (
                               <div className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 rounded-t-full"></div>
                           )}
                       </button>
                   ))}
               </div>
           </div>
       </div>

       {/* Content */}
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {/* Left Sidebar Info */}
           <div className="space-y-6">
               <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-4">
                   <h3 className="font-bold text-slate-800 dark:text-white mb-2">About</h3>
                   
                   {isEditing ? (
                       <textarea 
                         value={formData.bio}
                         onChange={(e) => setFormData({...formData, bio: e.target.value})}
                         className="w-full p-2 bg-slate-50 dark:bg-slate-900 border rounded-lg text-sm"
                         rows={3}
                       />
                   ) : (
                       <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                           {formData.bio}
                       </p>
                   )}

                   <div className="pt-4 border-t border-slate-100 dark:border-slate-700 space-y-3">
                       <div className="flex items-center gap-3 text-sm">
                           <School className="text-slate-400" size={18} />
                           <span className="text-slate-600 dark:text-slate-400">Target: </span>
                           <span className="font-semibold text-slate-800 dark:text-white">{formData.targetExam}</span>
                       </div>
                       <div className="flex items-center gap-3 text-sm">
                           <Book className="text-slate-400" size={18} />
                           <span className="text-slate-600 dark:text-slate-400">College: </span>
                           <span className="font-semibold text-slate-800 dark:text-white">{formData.targetCollege}</span>
                       </div>
                   </div>
               </div>

               {/* Quick Stats */}
               <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 className="font-bold text-slate-800 dark:text-white mb-4">Stats Overview</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg text-center">
                            <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{user?.streak}</div>
                            <div className="text-xs text-slate-500">Day Streak</div>
                        </div>
                        <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg text-center">
                            <div className="text-2xl font-bold text-green-600 dark:text-green-400">42</div>
                            <div className="text-xs text-slate-500">Tasks Done</div>
                        </div>
                        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-center">
                            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">128h</div>
                            <div className="text-xs text-slate-500">Study Time</div>
                        </div>
                        <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-center">
                            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">#42</div>
                            <div className="text-xs text-slate-500">Rank</div>
                        </div>
                    </div>
               </div>
           </div>

           {/* Right Content Area */}
           <div className="md:col-span-2 space-y-6">
                {activeTab === 'overview' && (
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                        <h3 className="font-bold text-slate-800 dark:text-white mb-6">Recent Activity</h3>
                        <div className="space-y-6">
                             {/* Mock Activity List */}
                             {[1, 2, 3].map((i) => (
                                 <div key={i} className="flex gap-4">
                                     <div className="flex-shrink-0 w-2 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
                                     <div className="pb-6 border-b border-slate-100 dark:border-slate-700 w-full last:border-0">
                                         <p className="text-slate-800 dark:text-white font-medium">Completed 2 hour study session</p>
                                         <p className="text-sm text-slate-500 mt-1">Physics • Electrostatics</p>
                                         <span className="text-xs text-slate-400 mt-2 block">2 hours ago</span>
                                     </div>
                                 </div>
                             ))}
                        </div>
                    </div>
                )}

                {activeTab === 'settings' && (
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-6">
                        <h3 className="font-bold text-slate-800 dark:text-white mb-4">Preferences</h3>
                        
                        <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 rounded-xl">
                            <div className="flex items-center gap-4">
                                <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 rounded-lg">
                                    <Moon size={20} />
                                </div>
                                <div>
                                    <p className="font-medium text-slate-800 dark:text-white">Dark Mode</p>
                                    <p className="text-xs text-slate-500">Switch between light and dark themes</p>
                                </div>
                            </div>
                            <div className="w-12 h-6 bg-slate-300 rounded-full relative cursor-pointer">
                                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 rounded-xl">
                            <div className="flex items-center gap-4">
                                <div className="p-2 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-lg">
                                    <Bell size={20} />
                                </div>
                                <div>
                                    <p className="font-medium text-slate-800 dark:text-white">Notifications</p>
                                    <p className="text-xs text-slate-500">Receive updates about study squad</p>
                                </div>
                            </div>
                            <div className="w-12 h-6 bg-green-500 rounded-full relative cursor-pointer">
                                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                            </div>
                        </div>
                    </div>
                )}
           </div>
       </div>
    </div>
  );
};

export default Profile;
