
import React from 'react';

interface Props {
  batteryLevel: number;
  isDanger: boolean;
}

const DeviceMonitor: React.FC<Props> = ({ batteryLevel, isDanger }) => {
  const isOffline = batteryLevel === -1;
  const isLow = batteryLevel > 0 && batteryLevel < 20;

  return (
    <div className={`flex items-center gap-6 px-6 py-3 rounded-2xl border ${
      isDanger ? 'bg-red-900/40 border-red-700' : 'bg-white border-gray-100 shadow-sm'
    }`}>
      <div className="flex items-center gap-3 border-r border-gray-200 dark:border-zinc-700 pr-6">
        <div className={`w-3 h-3 rounded-full ${isOffline ? 'bg-gray-400' : 'bg-green-500 animate-pulse'}`}></div>
        <span className={`text-xs font-black uppercase tracking-widest ${isDanger ? 'text-red-200' : 'text-gray-500'}`}>
          {isOffline ? 'OFFLINE' : 'LIVE'}
        </span>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative w-12 h-6 border-2 border-gray-300 rounded-md p-0.5">
          <div 
            className={`h-full rounded-sm transition-all duration-1000 ${
              isLow ? 'bg-red-500' : 'bg-green-500'
            }`}
            style={{ width: `${isOffline ? 0 : Math.max(5, batteryLevel)}%` }}
          ></div>
          <div className="absolute -right-2 top-1.5 w-1.5 h-2 bg-gray-300 rounded-r-sm"></div>
        </div>
        <div>
          <p className={`text-[10px] font-bold uppercase ${isDanger ? 'text-red-300' : 'text-gray-400'}`}>Battery Status</p>
          <p className={`text-sm font-black ${isLow ? 'text-red-500' : (isDanger ? 'text-white' : 'text-gray-900')}`}>
            {isOffline ? '?? %' : `${batteryLevel}%`}
          </p>
        </div>
      </div>

      {isLow && !isOffline && (
        <div className="flex items-center gap-2 bg-red-100 text-red-600 px-3 py-1.5 rounded-xl animate-bounce">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          <span className="text-[10px] font-black uppercase">Critically Low</span>
        </div>
      )}
    </div>
  );
};

export default DeviceMonitor;
