import React, { useState } from 'react';
import {
  Train as TrainIcon,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  RefreshCw,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  MapPin,
  Gauge,
  Radio,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from 'recharts';
import {
  mockKpiSummary,
  mockTrains,
  mockDelayDistribution,
} from '../data/mockRailwayData';
import { Train } from '../types/railway';
import { RailwayMap } from '../components/RailwayMap';
import { NavTab } from '../components/Sidebar';

interface DashboardViewProps {
  setActiveTab: (tab: NavTab) => void;
  selectedTrain: Train;
  setSelectedTrain: (train: Train) => void;
  isDarkMode: boolean;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  setActiveTab,
  selectedTrain,
  setSelectedTrain,
  isDarkMode,
}) => {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const cardBg = isDarkMode
    ? 'bg-[#132238] border-slate-700/60 text-slate-100 shadow-xl'
    : 'bg-white border-slate-200/90 text-slate-900 shadow-sm hover:shadow-md';

  const innerBg = isDarkMode
    ? 'bg-[#08111F]/60 border-slate-700/40'
    : 'bg-slate-50 border-slate-200/80';

  const textMuted = isDarkMode ? 'text-slate-400' : 'text-slate-500';

  return (
    <div className="p-6 space-y-6 pb-12 transition-colors duration-200">
      {/* 1. Top 4 KPI Cards (Matching exact design from new screenshot) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* KPI 1: Active Trains */}
        <div className={`p-4 rounded-2xl border transition-all ${cardBg}`}>
          <div className="flex items-center justify-between text-xs font-medium mb-1">
            <span className={textMuted}>Active Trains</span>
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
              <TrainIcon className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-black font-mono-num tracking-tight">
            {mockKpiSummary.activeTrains}
          </div>
          <div className="text-xs font-bold text-emerald-500 mt-1 flex items-center gap-1">
            <span>+12 today</span>
          </div>
        </div>

        {/* KPI 2: On Time */}
        <div className={`p-4 rounded-2xl border transition-all ${cardBg}`}>
          <div className="flex items-center justify-between text-xs font-medium mb-1">
            <span className={textMuted}>On Time</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-black font-mono-num tracking-tight">
            {mockKpiSummary.onTimePerformance}%
          </div>
          <div className="text-xs font-semibold text-emerald-500 mt-1">
            82 Trains
          </div>
        </div>

        {/* KPI 3: Average Delay */}
        <div className={`p-4 rounded-2xl border transition-all ${cardBg}`}>
          <div className="flex items-center justify-between text-xs font-medium mb-1">
            <span className={textMuted}>Average Delay</span>
            <div className="p-2 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-black font-mono-num tracking-tight flex items-baseline gap-1">
            <span>{mockKpiSummary.averageDelayMinutes}</span>
            <span className="text-sm font-normal text-slate-500">min</span>
          </div>
          <div className="text-xs font-bold text-red-500 mt-1">
            +5 min today
          </div>
        </div>

        {/* KPI 4: ETA Accuracy */}
        <div className={`p-4 rounded-2xl border transition-all ${cardBg}`}>
          <div className="flex items-center justify-between text-xs font-medium mb-1">
            <span className={textMuted}>ETA Accuracy</span>
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-black font-mono-num tracking-tight">
            {mockKpiSummary.etaAccuracyPercent}%
          </div>
          <div className="text-xs font-bold text-emerald-500 mt-1">
            +2.6%
          </div>
        </div>
      </div>

      {/* 2. Middle Grid: Live Train Map (Left) & Train Status Overview (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Card (6 cols): Live Train Map */}
        <div className="lg:col-span-6 space-y-4">
          <div className={`p-5 rounded-2xl border ${cardBg}`}>
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700/60 pb-3 mb-4">
              <h2 className="text-sm font-bold flex items-center gap-2">
                <span>Live Train Map</span>
              </h2>
              <button
                onClick={() => setActiveTab('tracking')}
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-semibold"
              >
                Full Screen →
              </button>
            </div>

            <RailwayMap
              selectedTrain={selectedTrain}
              allTrains={mockTrains}
              onSelectTrain={setSelectedTrain}
            />
          </div>
        </div>

        {/* Right Card (6 cols): Train Status Overview */}
        <div className="lg:col-span-6 space-y-4">
          <div className={`p-5 rounded-2xl border ${cardBg} flex flex-col justify-between h-full`}>
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700/60 pb-3 mb-4">
                <h2 className="text-sm font-bold">Train Status Overview</h2>
                <select
                  value={selectedTrain.id}
                  onChange={(e) => {
                    const found = mockTrains.find((t) => t.id === e.target.value);
                    if (found) setSelectedTrain(found);
                  }}
                  className={`text-xs rounded-xl px-3 py-1.5 border font-semibold cursor-pointer ${
                    isDarkMode
                      ? 'bg-[#0B1F3A] border-slate-700 text-slate-200'
                      : 'bg-slate-100 border-slate-300 text-slate-800'
                  }`}
                >
                  {mockTrains.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.number} - {t.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Train Header Info */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-blue-600 text-white font-bold">
                    <TrainIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-black tracking-tight">
                      {selectedTrain.number} - {selectedTrain.name}
                    </h3>
                    <p className={`text-xs ${textMuted}`}>
                      {selectedTrain.origin} ({selectedTrain.originCode}) → {selectedTrain.destination} ({selectedTrain.destinationCode})
                    </p>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                  Running
                </span>
              </div>

              {/* Train Metrics Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div className={`p-3 rounded-xl border ${innerBg}`}>
                  <span className={`${textMuted} block text-[11px] font-medium`}>Current Station</span>
                  <span className="font-bold text-sm block mt-0.5">{selectedTrain.currentStation} ({selectedTrain.currentStationCode})</span>
                </div>

                <div className={`p-3 rounded-xl border ${innerBg}`}>
                  <span className={`${textMuted} block text-[11px] font-medium`}>Next Station</span>
                  <span className="font-bold text-sm block mt-0.5">{selectedTrain.nextStation} ({selectedTrain.nextStationCode})</span>
                </div>

                <div className={`p-3 rounded-xl border ${innerBg}`}>
                  <span className={`${textMuted} block text-[11px] font-medium`}>Current Speed</span>
                  <span className="font-extrabold text-sm text-blue-600 dark:text-blue-400 font-mono block mt-0.5">
                    {selectedTrain.currentSpeed} km/h
                  </span>
                </div>

                <div className={`p-3 rounded-xl border ${innerBg}`}>
                  <span className={`${textMuted} block text-[11px] font-medium`}>Delay</span>
                  <span className="font-extrabold text-sm text-red-500 font-mono block mt-0.5">
                    +{selectedTrain.overallDelayMinutes} min
                  </span>
                </div>

                <div className={`p-3 rounded-xl border ${innerBg}`}>
                  <span className={`${textMuted} block text-[11px] font-medium`}>Distance Covered</span>
                  <span className="font-bold text-sm font-mono block mt-0.5">1,156 km</span>
                </div>

                <div className={`p-3 rounded-xl border ${innerBg}`}>
                  <span className={`${textMuted} block text-[11px] font-medium`}>Last Updated</span>
                  <span className="font-mono text-xs font-semibold block mt-0.5 text-slate-600 dark:text-slate-400">
                    10:30:45 AM
                  </span>
                </div>
              </div>
            </div>

            {/* AI Explanation Mini Banner */}
            <div className="mt-4 p-3 rounded-xl bg-gradient-to-r from-blue-600/10 via-indigo-600/10 to-blue-600/10 border border-blue-500/20 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-500" />
                <span>AI Confidence Rating: <strong className="text-emerald-500 font-mono">{selectedTrain.confidencePercent}% Verified</strong></span>
              </div>
              <button
                onClick={() => setActiveTab('prediction')}
                className="text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline"
              >
                Predict ETA →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bottom Grid: Upcoming Arrivals Table (Left 7 cols) & Delay Distribution (Right 5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Table (7 cols): Upcoming Arrivals (Next 4 Stations) */}
        <div className="lg:col-span-7 space-y-4">
          <div className={`p-5 rounded-2xl border ${cardBg}`}>
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700/60 pb-3 mb-4">
              <h3 className="text-sm font-bold">Upcoming Arrivals (Next 4 Stations)</h3>
              <span className="text-xs text-slate-400 font-mono font-medium">Real-time Telemetry</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className={`border-b ${isDarkMode ? 'border-slate-700/60 text-slate-400' : 'border-slate-200 text-slate-500'} text-[11px] font-semibold uppercase tracking-wider`}>
                    <th className="py-2.5 px-2">Station</th>
                    <th className="py-2.5 px-2">Scheduled Time</th>
                    <th className="py-2.5 px-2">AI Predicted ETA</th>
                    <th className="py-2.5 px-2">Delay</th>
                    <th className="py-2.5 px-2">Platform</th>
                    <th className="py-2.5 px-2 text-right">Confidence</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${isDarkMode ? 'divide-slate-700/40' : 'divide-slate-100'}`}>
                  {selectedTrain.routeStations.slice(2, 6).map((st, i) => (
                    <tr key={i} className={`hover:bg-slate-50 dark:hover:bg-[#1B2D4A]/50 transition-colors`}>
                      <td className="py-3 px-2 font-bold">
                        <div>
                          <span className="font-mono text-sm block">{st.stationName} ({st.stationCode})</span>
                        </div>
                      </td>
                      <td className="py-3 px-2 font-mono-num text-slate-500 dark:text-slate-300">{st.scheduledArrival}</td>
                      <td className="py-3 px-2 font-mono-num font-bold text-emerald-600 dark:text-emerald-400">{st.aiPredictedEta}</td>
                      <td className="py-3 px-2 font-mono-num">
                        {st.delayMinutes > 0 ? (
                          <span className="text-red-500 font-bold">+{st.delayMinutes} min</span>
                        ) : (
                          <span className="text-emerald-500 font-bold">0 min</span>
                        )}
                      </td>
                      <td className="py-3 px-2 font-mono font-semibold">{st.platform || 'PF 1'}</td>
                      <td className="py-3 px-2 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-16 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-emerald-500 rounded-full"
                              style={{ width: `${st.confidencePercent}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Donut Chart (5 cols): Delay Distribution */}
        <div className="lg:col-span-5 space-y-4">
          <div className={`p-5 rounded-2xl border ${cardBg} flex flex-col justify-between h-full`}>
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700/60 pb-3 mb-2">
              <h3 className="text-sm font-bold">Delay Distribution</h3>
              <span className="text-xs text-slate-400 font-mono">128 Active Trains</span>
            </div>

            <div className="h-44 relative flex items-center justify-center my-2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={mockDelayDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {mockDelayDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDarkMode ? '#0B1F3A' : '#FFFFFF',
                      borderColor: isDarkMode ? '#334155' : '#E2E8F0',
                      borderRadius: '8px',
                      fontSize: '12px',
                      color: isDarkMode ? '#FFF' : '#000',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute text-center pointer-events-none">
                <span className="text-2xl font-black font-mono-num block leading-none">128</span>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Trains</span>
              </div>
            </div>

            {/* Legend Grid */}
            <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-200 dark:border-slate-700/40">
              {mockDelayDistribution.map((d, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }}></span>
                  <span className={`${textMuted} truncate text-[11px]`}>{d.name}</span>
                  <span className="font-bold ml-auto font-mono text-[11px]">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
