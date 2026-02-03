import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { ref, onValue, update } from 'firebase/database';
import { UserProfile, Alert, HistoryItem } from '../types';
import Sidebar from './Sidebar';
import RealTimeAlerts from './RealTimeAlerts';
import EmotionalWellness from './EmotionalWellness';
import HistoryPanel from './HistoryPanel';
import DeviceMonitor from './DeviceMonitor';
import MapView from './MapView';

interface Props {
  childId: string;
  childProfile: UserProfile | null;
  onLogout: () => void;
}

const Dashboard: React.FC<Props> = ({ childId, childProfile, onLogout }) => {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [activeAlert, setActiveAlert] = useState<Alert | null>(null);
  const [focusLocation, setFocusLocation] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    // Listen to alerts
    const alertsRef = ref(db, 'alerts');
    const unsubscribeAlerts = onValue(alertsRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const alertList = Object.keys(data)
          .map(key => ({ id: key, ...data[key] } as Alert))
          .filter(a => {
            // Robust matching: Check ID, Name, or Phone
            const matchId = childId && a.childId === childId;
            const matchName = childProfile?.name && a.userName === childProfile.name; // JSON uses userName
            const matchPhone = childProfile?.phone && a.phone === childProfile.phone;

            // For now, strict matching. If current user is Admin, might want to show all.
            // But we are in "Parent" dashboard mode.
            return matchId || matchName || matchPhone;
          })
          .sort((a, b) => b.timestamp - a.timestamp);

        setAlerts(alertList);

        // Auto-show critical active alerts
        const latestActive = alertList.find(a => a.status === 'ACTIVE');
        if (latestActive) {
          setActiveAlert(latestActive);
        }
      } else {
        setAlerts([]);
      }
    });

    // Listen to history
    // Fallback: If childId is valid, listen
    if (childId) {
      const historyRef = ref(db, `users/${childId}/history`);
      const unsubscribeHistory = onValue(historyRef, (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.val();
          const historyList = Object.keys(data)
            .map(key => ({ id: key, ...data[key] } as HistoryItem))
            .sort((a, b) => b.timestamp - a.timestamp);
          setHistory(historyList);
        } else {
          setHistory([]);
        }
      });

      return () => {
        unsubscribeAlerts();
        unsubscribeHistory();
      };
    }

    return () => unsubscribeAlerts();
  }, [childId, childProfile]);

  const toggleDangerZone = () => {
    if (childProfile) {
      const childRef = ref(db, `users/${childId}`);
      update(childRef, { dangerZoneActive: !childProfile.dangerZoneActive });
    }
  };

  const handleNavigate = (section: string) => {
    let id = '';
    if (section === 'dashboard' || section === 'wellness') id = 'wellness-section';
    if (section === 'history') id = 'history-section';
    if (section === 'map') id = 'map-section';

    if (id) {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const dashboardTheme = childProfile?.dangerZoneActive
    ? "bg-stone-900 text-white"
    : "bg-gray-50 text-gray-900";

  return (
    <div className={`flex min-h-screen ${dashboardTheme} transition-colors duration-500`}>
      <Sidebar
        onLogout={onLogout}
        dangerZoneActive={!!childProfile?.dangerZoneActive}
        onToggleDangerZone={toggleDangerZone}
        onNavigate={handleNavigate}
      />

      <main className="flex-1 overflow-y-auto p-4 lg:p-8 h-screen scroll-smooth">
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold">Safety Command Center</h1>
            <p className={`${childProfile?.dangerZoneActive ? 'text-red-400' : 'text-gray-500'} font-medium`}>
              Monitoring: <span className="font-bold underline">{childProfile?.name || 'Child'}</span>
            </p>
          </div>
          <DeviceMonitor
            batteryLevel={childProfile?.batteryLevel ?? -1}
            isDanger={!!childProfile?.dangerZoneActive}
          />
        </header>

        {/* Real-time critical Alert Overlay/Modal is handled in ActiveAlertPopup */}
        <RealTimeAlerts
          activeAlert={activeAlert}
          onClose={() => setActiveAlert(null)}
          onResolve={(id) => {
            const alertRef = ref(db, `alerts/${id}`);
            update(alertRef, { status: 'RESOLVED' });
            setActiveAlert(null);
          }}
        />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Main Content Area */}
          <div className="xl:col-span-2 space-y-6">
            <div id="wellness-section" className="bg-white dark:bg-zinc-800 rounded-3xl shadow-sm border border-gray-100 dark:border-zinc-700 overflow-hidden">
              <div className="p-6 border-b dark:border-zinc-700 flex justify-between items-center">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <span className="p-1.5 bg-red-100 text-safety-red rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="m16 10-4 4-4-4" /></svg>
                  </span>
                  Emotional Wellness Monitor
                </h2>
              </div>
              <div className="p-6">
                <EmotionalWellness history={history} />
              </div>
            </div>

            <div id="map-section" className="bg-white dark:bg-zinc-800 rounded-3xl shadow-sm border border-gray-100 dark:border-zinc-700 overflow-hidden">
              <div className="p-6 border-b dark:border-zinc-700">
                <h2 className="text-xl font-bold flex items-center gap-2 text-gray-900 dark:text-white">
                  <span className="p-1.5 bg-blue-100 text-blue-600 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                  </span>
                  Safety Zone Mapping
                </h2>
              </div>
              <div className="h-[400px]">
                <MapView
                  history={history}
                  profile={childProfile}
                  focusLocation={focusLocation}
                />
              </div>
            </div>
          </div>

          {/* Side Panel: Evidence & History */}
          <div className="space-y-6" id="history-section">
            <HistoryPanel
              history={history}
              onFocus={(lat, lng) => setFocusLocation({ lat, lng })}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
