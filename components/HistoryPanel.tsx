import React from 'react';
import { HistoryItem } from '../types';

interface Props {
  history: HistoryItem[];
  onFocus: (lat: number, lng: number) => void;
}

const HistoryPanel: React.FC<Props> = ({ history, onFocus }) => {
  return (
    <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-sm border border-gray-100 dark:border-zinc-700 h-full flex flex-col overflow-hidden">
      <div className="p-6 border-b dark:border-zinc-700 bg-gray-50/50 dark:bg-zinc-900/50">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <span className="p-1.5 bg-gray-200 text-gray-600 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20v-6M9 20V10M12 10V4M15 20v-4" /></svg>
          </span>
          Evidence Archive
        </h2>
        <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-wider">All historical incidents and audio recordings</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[800px]">
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mb-4"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
            <p className="font-bold">No history available</p>
          </div>
        ) : (
          history.map((item) => (
            <div key={item.id} className="p-4 rounded-2xl bg-gray-50 dark:bg-zinc-900/50 border border-gray-100 dark:border-zinc-800 hover:border-safety-red transition-all group">
              <div className="flex items-center justify-between mb-3">
                <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-widest ${['Panic', 'Fear', 'Voice SOS', 'Distress (Auto-Fallback)'].includes(item.emotion)
                    ? 'bg-red-100 text-red-600'
                    : 'bg-gray-200 text-gray-600'
                  }`}>
                  {item.emotion}
                </span>
                <span className="text-[10px] font-bold text-gray-400">
                  {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>

              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:bg-safety-red group-hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-gray-600 dark:text-gray-300">Audio evidence synchronized</p>
                  <p className="text-[10px] text-gray-400 truncate max-w-[150px]">{new Date(item.timestamp).toDateString()}</p>
                </div>
                <button
                  onClick={() => onFocus(item.latitude, item.longitude)}
                  className="p-2 bg-white rounded-lg text-gray-400 hover:text-safety-red transition-all border border-gray-100 hover:bg-red-50"
                  title="View Location on Map"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                </button>
              </div>

              {item.audioUrl && (
                <audio controls className="h-8 w-full opacity-60 hover:opacity-100 transition-all">
                  <source src={item.audioUrl} type="audio/mpeg" />
                </audio>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HistoryPanel;
