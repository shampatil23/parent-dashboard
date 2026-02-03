import React from 'react';
import { HistoryItem, UserProfile } from '../types';

interface Props {
  history: HistoryItem[];
  profile: UserProfile | null;
  focusLocation?: { lat: number; lng: number } | null;
}

const MapView: React.FC<Props> = ({ history, profile, focusLocation }) => {
  if (!profile) return <div className="h-full bg-gray-100 flex items-center justify-center font-bold text-gray-400">Loading Map...</div>;

  // Determine center: Focus Location takes priority, then Profile Location, then Default
  const lat = focusLocation?.lat || profile.latitude || 28.6139;
  const lng = focusLocation?.lng || profile.longitude || 77.2090;

  // Clean Embed URL for Google Maps
  // using 'z=15' for zoom, 't=m' for standard map (k for satellite)
  const mapSrc = `https://maps.google.com/maps?q=${lat},${lng}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="h-full w-full relative rounded-3xl overflow-hidden bg-white dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700">
      <iframe
        width="100%"
        height="100%"
        id="gmap_canvas"
        src={mapSrc}
        frameBorder="0"
        scrolling="no"
        marginHeight={0}
        marginWidth={0}
        className="w-full h-full grayscale-[20%] dark:invert-[90%] dark:hue-rotate-[180deg]"
        title="Live Location Map"
      ></iframe>

      {/* Overlay Status Badge */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        <div className={`p-3 rounded-2xl shadow-xl border flex items-center gap-3 transition-colors ${profile.dangerZoneActive ? 'bg-red-600 text-white border-red-500' : 'bg-white text-gray-900 border-gray-100'
          }`}>
          <div className={`w-4 h-4 rounded-full animate-ping ${profile.dangerZoneActive ? 'bg-white' : 'bg-blue-500'
            }`}></div>
          <span className="text-xs font-black uppercase tracking-wider">
            {profile.dangerZoneActive ? 'Danger Zone Active' : 'Live Tracking'}
          </span>
        </div>
      </div>

      {/* Recent Events Overlay (Simulating markers) */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-2 max-w-[240px]">
        {history.slice(0, 2).map((h, i) => { // Show top 2 recent dangerous events
          const isSOS = (h.emotion === 'Panic' || h.emotion === 'Fear' || h.emotion === 'Voice SOS' || h.emotion === 'Distress (Auto-Fallback)');
          if (!isSOS) return null;

          return (
            <div key={h.id || i} className="bg-white/90 dark:bg-black/80 backdrop-blur-md p-3 rounded-xl shadow-lg border-l-4 border-safety-red transition-all hover:scale-105">
              <div className="flex justify-between items-start mb-1 gap-2">
                <span className="text-[10px] font-bold uppercase text-red-600 px-1.5 py-0.5 bg-red-50 rounded">
                  {h.emotion}
                </span>
                <span className="text-[10px] text-gray-400 whitespace-nowrap">{new Date(h.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <div className="flex items-center gap-1 mt-1">
                <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                <p className="text-xs font-bold text-gray-800 dark:text-gray-200">
                  Lat: {h.latitude.toFixed(4)}...
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MapView;
