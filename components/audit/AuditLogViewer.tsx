"use client";

import { useState, useEffect } from 'react';
import { getAuditLog, AuditEntry } from '@/lib/audit';
import { getCurrentUser } from '@/lib/user-context';

export function AuditLogViewer() {
  const [logs, setLogs] = useState<AuditEntry[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const user = getCurrentUser();

  useEffect(() => {
    if (isOpen) {
      setLogs(getAuditLog());
    }
  }, [isOpen]);

  // Only allow admins to view logs
  if (user.role !== 'admin') {
    return null;
  }

  return (
    <div className="fixed bottom-2 right-2 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-blue-600 text-white text-xs px-3 py-1.5 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
      >
        {isOpen ? '✕' : '📋'}
      </button>
      
      {isOpen && (
        <div className="absolute bottom-8 right-0 w-80 max-h-64 overflow-auto bg-white rounded-lg shadow-xl border p-3 text-xs">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold">Audit Log</h3>
            <span className="text-slate-400 text-[10px]">{logs.length}</span>
          </div>
          {logs.length === 0 ? (
            <p className="text-slate-400 text-[10px]">Aucune activité</p>
          ) : (
            <div className="space-y-1">
              {logs.slice().reverse().map((log, index) => (
                <div key={index} className="border-b border-gray-100 pb-1">
                  <div className="flex justify-between text-[10px]">
                    <span className="font-medium">{log.userName}</span>
                    <span className="text-slate-400">
                      {log.timestamp.toLocaleTimeString('fr-MA', {hour: '2-digit', minute: '2-digit'})}
                    </span>
                  </div>
                  <div className="text-slate-500 text-[9px]">
                    {log.action.replace(/_/g, ' ')}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}