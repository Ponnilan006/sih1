import React, { useState } from 'react';
import { Settings, Moon, Sun, Bell, Globe, User, Palette, Save, CheckCircle2 } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const [language, setLanguage] = useState('en');
  const [themeMode, setThemeMode] = useState<'dark' | 'midnight' | 'slate'>('dark');
  const [soundAlerts, setSoundAlerts] = useState(true);
  const [autoRefreshSec, setAutoRefreshSec] = useState(10);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="p-6 space-y-6 pb-12">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#132238] p-5 rounded-2xl border border-slate-700/60 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
            <Settings className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">System & Preference Settings</h1>
            <p className="text-xs text-slate-400">Configure control room visual theme, language, and audio alerts</p>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition-all active:scale-95"
        >
          <Save className="w-4 h-4" />
          <span>Save Preferences</span>
        </button>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-400 text-xs flex items-center gap-2 font-bold animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Settings saved successfully! Control room interface updated.</span>
        </div>
      )}

      {/* Settings Options Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1: Theme & Visual Style */}
        <div className="p-5 rounded-2xl bg-[#132238] border border-slate-700/60 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <Palette className="w-5 h-5 text-blue-400" />
            <span>Theme & Visual Customization</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="text-slate-300 font-medium block mb-2">Control Room Palette</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setThemeMode('dark')}
                  className={`p-3 rounded-xl border flex flex-col items-center gap-1 font-bold ${
                    themeMode === 'dark'
                      ? 'border-blue-500 bg-blue-900/30 text-white'
                      : 'border-slate-700 bg-[#08111F] text-slate-400'
                  }`}
                >
                  <Moon className="w-4 h-4 text-blue-400" />
                  <span>Dark Navy</span>
                </button>
                <button
                  onClick={() => setThemeMode('midnight')}
                  className={`p-3 rounded-xl border flex flex-col items-center gap-1 font-bold ${
                    themeMode === 'midnight'
                      ? 'border-blue-500 bg-blue-900/30 text-white'
                      : 'border-slate-700 bg-[#08111F] text-slate-400'
                  }`}
                >
                  <Moon className="w-4 h-4 text-purple-400" />
                  <span>Midnight</span>
                </button>
                <button
                  onClick={() => setThemeMode('slate')}
                  className={`p-3 rounded-xl border flex flex-col items-center gap-1 font-bold ${
                    themeMode === 'slate'
                      ? 'border-blue-500 bg-blue-900/30 text-white'
                      : 'border-slate-700 bg-[#08111F] text-slate-400'
                  }`}
                >
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span>Slate Control</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Language Selector */}
        <div className="p-5 rounded-2xl bg-[#132238] border border-slate-700/60 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <Globe className="w-5 h-5 text-emerald-400" />
            <span>Multi-Language & Localization</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="text-slate-300 font-medium block mb-1">Display Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-[#08111F] border border-slate-700 text-slate-100 rounded-xl p-3 focus:outline-none focus:border-blue-500 font-medium"
              >
                <option value="en">English (Official Control Room)</option>
                <option value="hi">हिंदी (Hindi)</option>
                <option value="ta">தமிழ் (Tamil)</option>
                <option value="te">తెలుగు (Telugu)</option>
                <option value="mr">मराठी (Marathi)</option>
                <option value="bn">বাংলা (Bengali)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Card 3: Notification Alerts */}
        <div className="p-5 rounded-2xl bg-[#132238] border border-slate-700/60 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <Bell className="w-5 h-5 text-amber-400" />
            <span>Audio & Alert Preferences</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#08111F] border border-slate-700/60">
              <div>
                <span className="font-bold text-slate-100 block">Audible Siren on High Emergency</span>
                <span className="text-slate-400 text-[11px]">Play audio alert on severe weather or signal failures</span>
              </div>
              <input
                type="checkbox"
                checked={soundAlerts}
                onChange={(e) => setSoundAlerts(e.target.checked)}
                className="w-5 h-5 accent-blue-600 rounded cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium block">GPS Telemetry Polling Rate</label>
              <select
                value={autoRefreshSec}
                onChange={(e) => setAutoRefreshSec(Number(e.target.value))}
                className="w-full bg-[#08111F] border border-slate-700 text-slate-100 rounded-xl p-2.5"
              >
                <option value={5}>Every 5 Seconds (High Precision)</option>
                <option value={10}>Every 10 Seconds (Standard)</option>
                <option value={30}>Every 30 Seconds (Low Bandwidth)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Card 4: User Profile */}
        <div className="p-5 rounded-2xl bg-[#132238] border border-slate-700/60 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-700/60 pb-3">
            <User className="w-5 h-5 text-purple-400" />
            <span>Control Room Operator Profile</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="text-slate-300 font-medium block mb-1">Operator Name</label>
              <input
                type="text"
                defaultValue="Admin Controller"
                className="w-full bg-[#08111F] border border-slate-700 text-slate-100 rounded-xl p-2.5"
              />
            </div>
            <div>
              <label className="text-slate-300 font-medium block mb-1">Assigned Division</label>
              <input
                type="text"
                defaultValue="Ministry of Railways (SIH 2024 Command)"
                className="w-full bg-[#08111F] border border-slate-700 text-slate-100 rounded-xl p-2.5"
                readOnly
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
