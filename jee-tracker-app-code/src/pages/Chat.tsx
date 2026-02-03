import React, { useState, useRef, useEffect } from 'react';
import { Send, Image, Smile, Paperclip } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface Message {
  id: string;
  sender: string;
  avatar: string;
  content: string;
  timestamp: string;
  isMe: boolean;
  type?: 'text' | 'system';
}

const Chat = () => {
  const { user } = useAuth();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'System', avatar: '', content: 'Welcome to the Squad Chat! 🚀', timestamp: '10:00 AM', isMe: false, type: 'system' },
    { id: '2', sender: 'Rahul', avatar: '👨‍🔬', content: 'Hey guys, anyone solved the rotation problem?', timestamp: '10:05 AM', isMe: false },
    { id: '3', sender: 'Priya', avatar: '👩‍🏫', content: 'Yes, check the solution I pinned!', timestamp: '10:07 AM', isMe: false },
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: user?.displayName || 'Me',
      avatar: user?.avatar || '👤',
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };

    setMessages([...messages, newMessage]);
    setInput('');
    
    // Simulate reply
    setTimeout(() => {
        setMessages(prev => [...prev, {
            id: Date.now().toString(),
            sender: 'Amit',
            avatar: '🧘‍♂️',
            content: 'Keep it up! 🔥',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isMe: false
        }]);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
      {/* Chat Header */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50">
        <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center font-bold">
                JS
            </div>
            <div>
                <h3 className="font-bold text-slate-800 dark:text-white">JEE Squad Alpha</h3>
                <p className="text-xs text-green-500 font-medium">5 members online</p>
            </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-900/30">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'} ${msg.type === 'system' ? 'justify-center w-full' : ''}`}
          >
            {msg.type === 'system' ? (
                 <span className="bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs px-3 py-1 rounded-full">{msg.content}</span>
            ) : (
                <div className={`flex items-end gap-2 max-w-[75%] ${msg.isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                {!msg.isMe && (
                    <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-lg flex-shrink-0">
                    {msg.avatar}
                    </div>
                )}
                
                <div className={`flex flex-col ${msg.isMe ? 'items-end' : 'items-start'}`}>
                    {!msg.isMe && <span className="text-xs text-slate-500 ml-1 mb-1">{msg.sender}</span>}
                    <div 
                    className={`px-4 py-2 rounded-2xl shadow-sm ${
                        msg.isMe 
                        ? 'bg-indigo-600 text-white rounded-br-none' 
                        : 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-bl-none'
                    }`}
                    >
                    <p className="text-sm">{msg.content}</p>
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 mx-1">{msg.timestamp}</span>
                </div>
                </div>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700">
        <form onSubmit={sendMessage} className="flex items-center gap-3">
          <button type="button" className="text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
            <Paperclip size={20} />
          </button>
          
          <div className="flex-1 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center px-4 py-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 bg-transparent outline-none text-slate-800 dark:text-white text-sm"
            />
            <button type="button" className="text-slate-400 hover:text-slate-600 ml-2">
              <Smile size={20} />
            </button>
          </div>

          <button 
            type="submit" 
            disabled={!input.trim()}
            className="p-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full transition-colors shadow-lg shadow-indigo-200 dark:shadow-none disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send size={20} className={input.trim() ? "translate-x-0.5" : ""} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chat;
