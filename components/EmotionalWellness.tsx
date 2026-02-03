
import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { HistoryItem } from '../types';

interface Props {
  history: HistoryItem[];
}

const EmotionalWellness: React.FC<Props> = ({ history }) => {
  const chartData = useMemo(() => {
    // Group by day for the last 7 days
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return d.toISOString().split('T')[0];
    }).reverse();

    return last7Days.map(day => {
      const dayEntries = history.filter(h => new Date(h.timestamp).toISOString().split('T')[0] === day);
      const total = dayEntries.length || 1;

      const counts = {
        Happy: dayEntries.filter(e => e.emotion === 'Happy').length,
        Neutral: dayEntries.filter(e => e.emotion === 'Neutral').length,
        Sad: dayEntries.filter(e => e.emotion === 'Sad').length,
        Fear: dayEntries.filter(e =>
          e.emotion === 'Fear' ||
          e.emotion === 'Panic' ||
          e.emotion === 'Voice SOS' ||
          e.emotion === 'Distress (Auto-Fallback)'
        ).length,
      };

      return {
        name: new Date(day).toLocaleDateString('en-US', { weekday: 'short' }),
        happy: Math.round((counts.Happy / total) * 100),
        neutral: Math.round((counts.Neutral / total) * 100),
        sad: Math.round((counts.Sad / total) * 100),
        fear: Math.round((counts.Fear / total) * 100),
      };
    });
  }, [history]);

  const bullyingDetected = useMemo(() => {
    // Detect distress patterns (Sad/Fear) repeatedly after school hours (4–8 PM)
    const recentDistress = history.filter(h => {
      const hour = new Date(h.timestamp).getHours();
      return (h.emotion === 'Sad' || h.emotion === 'Fear' || h.emotion === 'Panic') && (hour >= 16 && hour <= 20);
    });
    return recentDistress.length >= 3;
  }, [history]);

  return (
    <div className="space-y-6">
      {bullyingDetected && (
        <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded-r-xl animate-pulse">
          <div className="flex items-start gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#B11226" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
            <div>
              <p className="font-black text-red-800 uppercase text-sm">Potential Bullying Detected</p>
              <p className="text-red-700 text-xs mt-1">Repeated distress patterns detected during after-school hours (4–8 PM). Recommendation: Initiate safe conversation.</p>
            </div>
          </div>
        </div>
      )}

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorHappy" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorFear" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600 }} dy={10} />
            <YAxis hide domain={[0, 100]} />
            <Tooltip
              contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
            />
            <Area type="monotone" dataKey="happy" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorHappy)" name="Happy %" />
            <Area type="monotone" dataKey="fear" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorFear)" name="Distress %" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap gap-4 pt-2">
        <LegendItem label="Happy" color="bg-emerald-500" />
        <LegendItem label="Distress" color="bg-red-500" />
        <LegendItem label="Neutral" color="bg-gray-400" />
      </div>
    </div>
  );
};

const LegendItem = ({ label, color }: { label: string, color: string }) => (
  <div className="flex items-center gap-2">
    <div className={`w-3 h-3 rounded-full ${color}`}></div>
    <span className="text-xs font-bold text-gray-500 uppercase">{label}</span>
  </div>
);

export default EmotionalWellness;
