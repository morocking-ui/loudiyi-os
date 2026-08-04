"use client";

import { getCurrentUser, getCurrentTime, getCurrentTimeOnly } from '@/lib/user-context';
import { useState, useEffect } from 'react';

export function UserInfo() {
  const user = getCurrentUser();
  const [time, setTime] = useState<string>('');

  // Update time every second
  useEffect(() => {
    // Set initial time
    setTime(getCurrentTimeOnly());
    
    // Update time every second
    const interval = setInterval(() => {
      setTime(getCurrentTimeOnly());
    }, 1000);
    
    // Clean up interval on component unmount
    return () => clearInterval(interval);
  }, []);

  // Get user initials
  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="flex items-center gap-4 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-blue-100">
      {/* Avatar */}
      <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
        {initials}
      </div>
      
      {/* User info */}
      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-800 text-sm">
            {user.name}
          </span>
          <span className="text-xs text-slate-400">|</span>
          <span className="text-xs text-slate-500">
            {user.role === 'admin' ? '👑 Admin' : user.role === 'manager' ? '📋 Manager' : '👀 Viewer'}
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span>🕐</span>
          <span className="font-mono">{time}</span>
        </div>
      </div>
    </div>
  );
}