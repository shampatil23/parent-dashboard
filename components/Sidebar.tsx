import React from 'react';

interface Props {
  onLogout: () => void;
  dangerZoneActive: boolean;
  onToggleDangerZone: () => void;
  onNavigate: (section: string) => void;
}

const Sidebar: React.FC<Props> = ({ onLogout, dangerZoneActive, onToggleDangerZone, onNavigate }) => {
  return (
    <aside className={`w-20 lg:w-72 flex-shrink-0 border-r transition-colors duration-500 ${dangerZoneActive ? 'bg-red-950 border-red-900' : 'bg-white border-gray-200'} flex flex-col p-6 sticky top-0 h-screen`}>
      <div className="flex items-center gap-3 mb-10 overflow-hidden">
        <div className="w-12 h-12 bg-safety-red rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg glow-red">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
        </div>
        <span className="text-xl font-extrabold tracking-tight hidden lg:block">BALMITRA</span>
      </div>

      <nav className="flex-1 space-y-2">
        <NavItem
          active
          onClick={() => onNavigate('dashboard')}
          icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1" /><rect width="7" height="5" x="14" y="3" rx="1" /><rect width="7" height="9" x="14" y="12" rx="1" /><rect width="7" height="5" x="3" y="16" rx="1" /></svg>}
          label="Dashboard"
          dark={dangerZoneActive}
        />
        <NavItem
          onClick={() => onNavigate('wellness')}
          icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>}
          label="Messages"
          dark={dangerZoneActive}
        />
        <NavItem
          onClick={() => onNavigate('history')}
          icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>}
          label="Safety History"
          dark={dangerZoneActive}
        />
        <NavItem
          onClick={() => onNavigate('map')}
          icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>}
          label="Safe Zones"
          dark={dangerZoneActive}
        />
      </nav>

      <div className="mt-auto space-y-6">
        <div className={`p-4 rounded-2xl ${dangerZoneActive ? 'bg-red-900/50 border border-red-700' : 'bg-red-50 border border-red-100'} hidden lg:block`}>
          <div className="flex items-center justify-between mb-2">
            <span className={`text-xs font-bold uppercase tracking-wider ${dangerZoneActive ? 'text-red-300' : 'text-red-700'}`}>Danger Zone Mode</span>
            <div
              onClick={onToggleDangerZone}
              className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${dangerZoneActive ? 'bg-red-600' : 'bg-gray-300'}`}
            >
              <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${dangerZoneActive ? 'right-1' : 'left-1'}`}></div>
            </div>
          </div>
          <p className={`text-[10px] leading-relaxed ${dangerZoneActive ? 'text-red-200' : 'text-red-600'}`}>
            When enabled, all alerts are prioritized as Critical Threats.
          </p>
        </div>

        <button
          onClick={onLogout}
          className={`w-full flex items-center justify-center lg:justify-start gap-3 p-3 rounded-xl font-bold transition-all ${dangerZoneActive ? 'hover:bg-red-900 text-red-200' : 'hover:bg-gray-100 text-gray-600'}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" x2="9" y1="12" y2="12" /></svg>
          <span className="hidden lg:block">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

const NavItem = ({ icon, label, active = false, dark = false, onClick }: { icon: any, label: string, active?: boolean, dark?: boolean, onClick?: () => void }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center justify-center lg:justify-start gap-3 p-3 rounded-xl font-semibold transition-all ${active
      ? (dark ? 'bg-red-800 text-white shadow-lg' : 'bg-safety-red text-white shadow-lg')
      : (dark ? 'text-red-300 hover:bg-red-900' : 'text-gray-500 hover:bg-gray-100')}`}>
    <div className="flex-shrink-0">{icon}</div>
    <span className="hidden lg:block text-sm">{label}</span>
  </button>
);

export default Sidebar;
