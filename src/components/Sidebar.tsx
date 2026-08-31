import React from 'react';
import {
  LayoutDashboard,
  Navigation,
  Timer,
  Brain,
  TrendingDown,
  Bell,
  FileText,
  Train,
  Building2,
  Shield,
  Settings,
  LogOut,
  HelpCircle,
  Activity,
  X,
} from 'lucide-react';
import { RailEtaLogo } from './RailEtaLogo';

export type NavTab =
  | 'dashboard'
  | 'tracking'
  | 'prediction'
  | 'analytics'
  | 'delays'
  | 'alerts'
  | 'reports'
  | 'trains'
  | 'stations'
  | 'admin'
  | 'settings';

interface SidebarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  alertCount: number;
  isMobileOpen?: boolean;
  setIsMobileOpen?: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  alertCount,
  isMobileOpen = false,
  setIsMobileOpen,
}) => {
  const menuItems = [
    { id: 'dashboard' as NavTab, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tracking' as NavTab, label: 'Live Tracking', icon: Navigation },
    { id: 'prediction' as NavTab, label: 'ETA Prediction', icon: Timer },
    { id: 'analytics' as NavTab, label: 'AI Analytics', icon: Brain },
    { id: 'delays' as NavTab, label: 'Delay Analysis', icon: TrendingDown },
    { id: 'alerts' as NavTab, label: 'Alerts', icon: Bell, badge: alertCount },
    { id: 'reports' as NavTab, label: 'Reports', icon: FileText },
    { id: 'trains' as NavTab, label: 'Trains', icon: Train },
    { id: 'stations' as NavTab, label: 'Stations', icon: Building2 },
    { id: 'admin' as NavTab, label: 'Admin Panel', icon: Shield },
    { id: 'settings' as NavTab, label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Drawer Overlay Backdrop */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen?.(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden animate-in fade-in"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`w-64 bg-[#0B1F3A] border-r border-[#132238] flex flex-col h-screen fixed md:sticky top-0 z-50 select-none shadow-2xl transition-transform duration-300 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="p-4 border-b border-[#132238]/60 bg-[#08111F]/40 backdrop-blur-md flex items-center justify-between">
          <RailEtaLogo size="md" showSubtitle={true} />
          {/* Mobile Close Button */}
          <button
            onClick={() => setIsMobileOpen?.(false)}
            className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-white bg-slate-800/60"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1 custom-scrollbar">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMobileOpen?.(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? 'bg-[#2563EB] text-white shadow-md translate-x-1'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-[#132238]/80'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-transform duration-200 group-hover:scale-110 ${
                      isActive ? 'text-white' : 'text-slate-400 group-hover:text-blue-400'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`px-2 py-0.5 text-xs font-bold rounded-full ${
                      isActive
                        ? 'bg-white text-blue-700'
                        : 'bg-red-500 text-white animate-pulse'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Footer Section */}
        <div className="p-3 border-t border-[#132238]/60 bg-[#08111F]/30 space-y-2">
          {/* System Status Card */}
          <div className="p-2.5 rounded-xl bg-[#132238]/90 border border-slate-700/40 text-xs">
            <div className="flex items-center justify-between mb-1">
              <span className="text-slate-400 font-medium flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-emerald-400" />
                System Status
              </span>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </div>
            <p className="text-emerald-400 font-semibold text-[11px]">All Systems Operational</p>
          </div>

          {/* High-speed Train Banner Artwork */}
          <div className="relative h-16 rounded-xl overflow-hidden bg-gradient-to-r from-blue-900/60 to-indigo-950/80 border border-blue-500/20 group">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent"></div>
            <div className="absolute bottom-1 right-1 left-1 flex items-center justify-between px-2 text-[10px] text-blue-300 font-mono">
              <span>RAIL-AI v2.4</span>
              <span className="text-emerald-400">99.98% ACCURACY</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
