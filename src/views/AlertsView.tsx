import React, { useState } from 'react';
import {
  Bell,
  AlertTriangle,
  CloudRain,
  Radio,
  Wrench,
  Gauge,
  Siren,
  CheckCircle2,
  Plus,
  X,
} from 'lucide-react';
import { Alert } from '../types/railway';
import { mockAlerts } from '../data/mockRailwayData';

interface AlertsViewProps {
  isDarkMode?: boolean;
}

export const AlertsView: React.FC<AlertsViewProps> = ({ isDarkMode = false }) => {
  const [alertsList, setAlertsList] = useState<Alert[]>(mockAlerts);
  const [filterSeverity, setFilterSeverity] = useState<'ALL' | 'High' | 'Medium' | 'Low'>('ALL');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newSeverity, setNewSeverity] = useState<'High' | 'Medium' | 'Low'>('High');

  const cardBg = isDarkMode
    ? 'bg-[#132238] border-slate-700/60 text-slate-100 shadow-xl'
    : 'bg-white border-slate-200/90 text-slate-900 shadow-sm';

  const textMuted = isDarkMode ? 'text-slate-400' : 'text-slate-500';

  const filtered = alertsList.filter(
    (a) => filterSeverity === 'ALL' || a.severity === filterSeverity
  );

  const handleAcknowledge = (id: string) => {
    setAlertsList((prev) =>
      prev.map((a) => (a.id === id ? { ...a, acknowledged: true } : a))
    );
  };

  const handleCreateAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;
    const newAlert: Alert = {
      id: `alt-${Date.now()}`,
      title: newTitle,
      description: newDesc || 'Emergency signal dispatched by control room operator.',
      severity: newSeverity,
      location: 'Central Junction (NDLS-BPL Section)',
      timestamp: 'Just now',
      iconType: newSeverity === 'High' ? 'emergency' : 'signal',
      affectedTrainsCount: 6,
      acknowledged: false,
    };
    setAlertsList([newAlert, ...alertsList]);
    setNewTitle('');
    setNewDesc('');
    setIsModalOpen(false);
  };

  return (
    <div className="p-6 space-y-6 pb-12 transition-colors duration-200">
      {/* Header Banner */}
      <div className={`p-5 rounded-2xl border ${cardBg} flex flex-wrap items-center justify-between gap-4`}>
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-red-500/15 text-red-500 border border-red-500/30">
            <Bell className="w-6 h-6 animate-bounce" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Active Control Room Alerts</h1>
            <p className={`text-xs ${textMuted}`}>Emergency signal failures, weather advisories & track maintenance</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value as any)}
            className={`text-xs rounded-xl px-3 py-2 border font-medium focus:outline-none cursor-pointer ${
              isDarkMode ? 'bg-[#08111F] border-slate-700 text-slate-200' : 'bg-slate-100 border-slate-300 text-slate-800'
            }`}
          >
            <option value="ALL">All Severity Levels</option>
            <option value="High">High Severity</option>
            <option value="Medium">Medium Severity</option>
            <option value="Low">Low Severity</option>
          </select>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold text-xs shadow-lg shadow-red-600/30 transition-all active:scale-95"
          >
            <Siren className="w-4 h-4" />
            <span>Dispatch Emergency Alert</span>
          </button>
        </div>
      </div>

      {/* Alert Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((alert) => (
          <div
            key={alert.id}
            className={`p-5 rounded-2xl border transition-all space-y-3 ${
              alert.acknowledged
                ? isDarkMode ? 'bg-[#132238]/60 border-slate-800 opacity-60' : 'bg-slate-50 border-slate-200 opacity-70'
                : alert.severity === 'High'
                ? isDarkMode ? 'bg-red-950/20 border-red-500/40 text-slate-100' : 'bg-red-50/80 border-red-200 text-slate-900'
                : alert.severity === 'Medium'
                ? isDarkMode ? 'bg-amber-950/20 border-amber-500/40 text-slate-100' : 'bg-amber-50/80 border-amber-200 text-slate-900'
                : cardBg
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`p-2.5 rounded-xl border ${
                    alert.severity === 'High'
                      ? 'bg-red-500/15 text-red-500 border-red-500/30'
                      : 'bg-amber-500/15 text-amber-500 border-amber-500/30'
                  }`}
                >
                  {alert.iconType === 'rain' && <CloudRain className="w-5 h-5" />}
                  {alert.iconType === 'signal' && <Radio className="w-5 h-5" />}
                  {alert.iconType === 'speed' && <Gauge className="w-5 h-5" />}
                  {alert.iconType === 'maintenance' && <Wrench className="w-5 h-5" />}
                  {alert.iconType === 'emergency' && <Siren className="w-5 h-5" />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold">{alert.title}</h3>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        alert.severity === 'High'
                          ? 'bg-red-500/20 text-red-600 dark:text-red-400 border border-red-500/30'
                          : 'bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30'
                      }`}
                    >
                      {alert.severity} Severity
                    </span>
                  </div>
                  <span className={`text-[11px] font-mono ${textMuted}`}>{alert.location}</span>
                </div>
              </div>

              <span className={`text-[10px] font-mono whitespace-nowrap ${textMuted}`}>{alert.timestamp}</span>
            </div>

            <p className={`text-xs ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>{alert.description}</p>

            <div className={`pt-3 border-t flex items-center justify-between text-xs ${isDarkMode ? 'border-slate-700/60' : 'border-slate-200'}`}>
              <span className={textMuted}>
                Affected Trains: <strong className="text-blue-600 dark:text-blue-400 font-mono">{alert.affectedTrainsCount} Trains</strong>
              </span>

              {alert.acknowledged ? (
                <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                  <CheckCircle2 className="w-4 h-4" />
                  Acknowledged
                </span>
              ) : (
                <button
                  onClick={() => handleAcknowledge(alert.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                    isDarkMode ? 'bg-slate-800 hover:bg-slate-700 text-slate-200' : 'bg-slate-200 hover:bg-slate-300 text-slate-800'
                  }`}
                >
                  Acknowledge Alert
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Dispatch Emergency Alert Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in">
          <div className={`w-full max-w-md border rounded-2xl shadow-2xl overflow-hidden p-6 space-y-4 ${
            isDarkMode ? 'bg-[#0B1F3A] border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <div className={`flex items-center justify-between border-b pb-3 ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>
              <h3 className="text-base font-bold flex items-center gap-2">
                <Siren className="w-5 h-5 text-red-500" />
                <span>Dispatch Emergency Alert</span>
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateAlert} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1">Alert Title</label>
                <input
                  type="text"
                  placeholder="e.g. Signal Power Loss at Itarsi Outer"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className={`w-full border rounded-xl p-2.5 focus:outline-none focus:border-red-500 font-medium ${
                    isDarkMode ? 'bg-[#08111F] border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                  required
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Severity Level</label>
                <select
                  value={newSeverity}
                  onChange={(e) => setNewSeverity(e.target.value as any)}
                  className={`w-full border rounded-xl p-2.5 focus:outline-none focus:border-red-500 font-medium ${
                    isDarkMode ? 'bg-[#08111F] border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                >
                  <option value="High">High Severity (Red Alert)</option>
                  <option value="Medium">Medium Severity (Amber Alert)</option>
                  <option value="Low">Low Severity (Yellow Advisory)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-1">Detailed Description</label>
                <textarea
                  rows={3}
                  placeholder="Provide incident specifics and speed restriction guidance..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className={`w-full border rounded-xl p-2.5 focus:outline-none focus:border-red-500 font-medium ${
                    isDarkMode ? 'bg-[#08111F] border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className={`px-4 py-2 rounded-xl font-semibold ${
                    isDarkMode ? 'bg-slate-800 hover:bg-slate-700 text-slate-300' : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
                  }`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold shadow-lg shadow-red-600/30"
                >
                  Broadcast Alert Now
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
