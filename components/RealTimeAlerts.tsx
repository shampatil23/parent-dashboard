
import React from 'react';
import { Alert } from '../types';

interface Props {
  activeAlert: Alert | null;
  onClose: () => void;
  onResolve: (id: string) => void;
}

const RealTimeAlerts: React.FC<Props> = ({ activeAlert, onClose, onResolve }) => {
  if (!activeAlert) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-white rounded-[2rem] overflow-hidden shadow-2xl animate-pulse-red">
        <div className="bg-safety-red p-8 text-white relative">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center animate-bounce">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#B11226" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
            </div>
            <div>
              <h2 className="text-4xl font-black tracking-tight">EMERGENCY ALERT</h2>
              <p className="opacity-90 font-bold uppercase tracking-wider">High Priority Threat Detected</p>
            </div>
          </div>
          <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-white/20 rounded-full transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
          </button>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-4">
              <Detail label="Child Name" value={activeAlert.childName || activeAlert.userName || 'Unknown Child'} />
              <Detail label="Emotion Detected" value={activeAlert.emotion} color="text-red-600 font-black" />
              <Detail label="Threat Level" value={activeAlert.threatLevel} color="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-black inline-block" />
              <Detail label="AI Confidence" value={`${activeAlert.confidence}%`} />
            </div>
            <div className="space-y-4">
              <Detail label="Last Known Location" value={activeAlert.locationName} />
              <Detail label="Timestamp" value={new Date(activeAlert.timestamp).toLocaleString()} />

              <div className="pt-4">
                <p className="text-xs font-bold text-gray-400 uppercase mb-2">Evidence Audio</p>
                <audio controls className="w-full">
                  <source src={activeAlert.audioUrl} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${activeAlert.latitude},${activeAlert.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-blue-600 text-white py-5 px-6 rounded-2xl flex items-center justify-center gap-3 font-black text-xl hover:bg-blue-700 transition-all shadow-lg"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
              GET DIRECTIONS
            </a>
            <button
              onClick={() => onResolve(activeAlert.id)}
              className="flex-1 bg-green-600 text-white py-5 px-6 rounded-2xl flex items-center justify-center gap-3 font-black text-xl hover:bg-green-700 transition-all shadow-lg"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
              MARK RESOLVED
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Detail = ({ label, value, color = "text-gray-900" }: { label: string, value: string, color?: string }) => (
  <div>
    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{label}</p>
    <div className={`text-xl font-bold ${color}`}>{value}</div>
  </div>
);

export default RealTimeAlerts;
