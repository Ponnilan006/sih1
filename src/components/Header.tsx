import React, { useState, useEffect } from 'react';
import { Search, Bell, Globe2, User, ChevronDown, Sparkles, Command, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  onSearchClick: () => void;
  selectedZone: string;
  setSelectedZone: (zone: string) => void;
  alertCount: number;
  onOpenAlerts: () => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onSearchClick,
  selectedZone,
  setSelectedZone,
  alertCount,
  onOpenAlerts,
  isDarkMode,
  setIsDarkMode,
}) => {
  const [currentTime, setCurrentTime] = useState<string>('');
  const [currentDate, setCurrentDate] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const dateStr = now.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        weekday: 'short',
      });
      const timeStr = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      setCurrentDate(dateStr);
      setCurrentTime(timeStr);
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header
      className={`h-16 px-6 flex items-center justify-between sticky top-0 z-20 transition-colors duration-200 ${
        isDarkMode
          ? 'bg-[#0B1F3A]/90 border-b border-[#132238] text-slate-100 backdrop-blur-md'
          : 'bg-white border-b border-slate-200/80 text-slate-800 shadow-sm'
      }`}
    >
      {/* Left: Global Search Input Command Button */}
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <button
          onClick={onSearchClick}
          className={`w-full flex items-center justify-between rounded-xl px-4 py-2 text-sm transition-all duration-200 group ${
            isDarkMode
              ? 'bg-[#132238] border border-slate-700/50 hover:border-blue-500/50 text-slate-300'
              : 'bg-slate-100/80 border border-slate-200 hover:border-blue-400 text-slate-600'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <Search className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" />
            <span className={isDarkMode ? 'text-slate-400 group-hover:text-slate-200' : 'text-slate-500 group-hover:text-slate-800'}>
              Search Train (e.g. 12678 or Chennai Express)...
            </span>
          </div>
          <div
            className={`flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-mono ${
              isDarkMode ? 'bg-[#08111F] border border-slate-700 text-slate-400' : 'bg-white border border-slate-300 text-slate-500'
            }`}
          >
            <Command className="w-3 h-3" />
            <span>K</span>
          </div>
        </button>
      </div>

      {/* Right Tools & Theme Controls */}
      <div className="flex items-center gap-4">
        {/* Dark / Light Mode Toggle Button */}
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all duration-200 ${
            isDarkMode
              ? 'bg-[#132238] border-slate-700/60 text-amber-400 hover:bg-[#1B2D4A]'
              : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
          }`}
          title="Toggle Light/Dark Theme Mode"
        >
          {isDarkMode ? (
            <>
              <Sun className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline text-slate-200">Light Mode</span>
            </>
          ) : (
            <>
              <Moon className="w-4 h-4 text-blue-600" />
              <span className="hidden sm:inline text-slate-700">Dark Mode</span>
            </>
          )}
        </button>

        {/* Zone Selector */}
        <div
          className={`hidden md:flex items-center gap-2 border rounded-xl px-3 py-1.5 text-xs ${
            isDarkMode
              ? 'bg-[#132238] border-slate-700/50 text-slate-300'
              : 'bg-slate-100 border-slate-200 text-slate-700'
          }`}
        >
          <Globe2 className="w-3.5 h-3.5 text-blue-500" />
          <select
            value={selectedZone}
            onChange={(e) => setSelectedZone(e.target.value)}
            className="bg-transparent font-medium focus:outline-none cursor-pointer pr-1"
          >
            <option value="ALL" className={isDarkMode ? 'bg-[#0B1F3A] text-slate-200' : 'bg-white text-slate-800'}>
              All Railway Zones
            </option>
            <option value="NR" className={isDarkMode ? 'bg-[#0B1F3A] text-slate-200' : 'bg-white text-slate-800'}>NR - Northern</option>
            <option value="WCR" className={isDarkMode ? 'bg-[#0B1F3A] text-slate-200' : 'bg-white text-slate-800'}>WCR - West Central</option>
            <option value="SCR" className={isDarkMode ? 'bg-[#0B1F3A] text-slate-200' : 'bg-white text-slate-800'}>SCR - South Central</option>
            <option value="SR" className={isDarkMode ? 'bg-[#0B1F3A] text-slate-200' : 'bg-white text-slate-800'}>SR - Southern</option>
            <option value="ER" className={isDarkMode ? 'bg-[#0B1F3A] text-slate-200' : 'bg-white text-slate-800'}>ER - Eastern</option>
            <option value="WR" className={isDarkMode ? 'bg-[#0B1F3A] text-slate-200' : 'bg-white text-slate-800'}>WR - Western</option>
          </select>
        </div>

        {/* Live Date & Time Display */}
        <div
          className={`hidden lg:flex items-center gap-2 border rounded-xl px-3 py-1.5 text-xs font-mono-num ${
            isDarkMode
              ? 'bg-[#132238]/80 border-slate-700/50'
              : 'bg-slate-100/90 border-slate-200'
          }`}
        >
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></div>
          <span className={isDarkMode ? 'text-slate-400 font-medium' : 'text-slate-600 font-medium'}>{currentDate}</span>
          <span className={isDarkMode ? 'text-slate-500' : 'text-slate-300'}>|</span>
          <span className="text-blue-600 dark:text-blue-400 font-bold tracking-wider">{currentTime}</span>
        </div>

        {/* Notifications Icon Button */}
        <button
          onClick={onOpenAlerts}
          className={`relative p-2 border rounded-xl transition-colors ${
            isDarkMode
              ? 'bg-[#132238] border-slate-700/50 text-slate-300 hover:bg-[#1B2D4A]'
              : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
          }`}
          title="Live Emergency Alerts"
        >
          <Bell className="w-4 h-4" />
          {alertCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-md">
              {alertCount}
            </span>
          )}
        </button>

        {/* Admin User Profile */}
        <div className={`flex items-center gap-3 pl-2 border-l ${isDarkMode ? 'border-slate-700/50' : 'border-slate-200'}`}>
          <div className="relative">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold shadow-sm">
              <User className="w-5 h-5" />
            </div>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white dark:border-[#0B1F3A] rounded-full"></span>
          </div>
          <div className="hidden md:flex flex-col text-left">
            <span className={`text-xs font-bold flex items-center gap-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Admin
              <Sparkles className="w-3 h-3 text-amber-500" />
            </span>
            <span className={`text-[11px] ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Control Room</span>
          </div>
          <ChevronDown className={`w-3.5 h-3.5 hidden md:block ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`} />
        </div>
      </div>
    </header>
  );
};
