import React, { useState } from 'react';
import {
  Navigation,
  Train as TrainIcon,
  Compass,
  Gauge,
  MapPin,
  Clock,
  Radio,
  RadioTower,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { RailwayMap } from '../components/RailwayMap';
import { mockTrains } from '../data/mockRailwayData';
import { Train } from '../types/railway';

interface LiveTrackingViewProps {
  selectedTrain: Train;
  setSelectedTrain: (t: Train) => void;
  isDarkMode?: boolean;
}

export const LiveTrackingView: React.FC<LiveTrackingViewProps> = ({
  selectedTrain,
  setSelectedTrain,
  isDarkMode = false,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const cardBg = isDarkMode
    ? 'bg-[#132238] border-slate-700/60 text-slate-100 shadow-xl'
    : 'bg-white border-slate-200/90 text-slate-900 shadow-sm';

  const innerBg = isDarkMode
    ? 'bg-[#08111F]/70 border-slate-700/50'
    : 'bg-slate-50 border-slate-200/80';

  const textMuted = isDarkMode ? 'text-slate-400' : 'text-slate-500';

  const filteredTrains = mockTrains.filter(
    (t) =>
      t.number.includes(searchTerm) ||
      t.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6 pb-12 transition-colors duration-200">
      {/* Header controls */}
      <div className={`p-4 rounded-2xl border ${cardBg} flex flex-wrap items-center justify-between gap-4`}>
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-blue-600 text-white font-bold">
            <Navigation className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Live Train Tracking</h1>
            <p className={`text-xs ${textMuted}`}>High-precision satellite GPS position & signal telemetry</p>
          </div>
        </div>

        {/* Search Train Bar */}
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Search train by name/number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`text-xs rounded-xl px-4 py-2 border w-64 focus:outline-none ${
              isDarkMode ? 'bg-[#08111F] border-slate-700 text-slate-200' : 'bg-slate-100 border-slate-300 text-slate-800'
            }`}
          />
          <select
            value={selectedTrain.id}
            onChange={(e) => {
              const found = mockTrains.find((t) => t.id === e.target.value);
              if (found) setSelectedTrain(found);
            }}
            className={`text-xs rounded-xl px-3 py-2 border font-semibold focus:outline-none cursor-pointer ${
              isDarkMode ? 'bg-[#0B1F3A] border-slate-700 text-slate-200' : 'bg-slate-100 border-slate-300 text-slate-800'
            }`}
          >
            {filteredTrains.map((t) => (
              <option key={t.id} value={t.id}>
                {t.number} - {t.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Grid: Telemetry Gauges & Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Telemetry Panel (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className={`p-5 rounded-2xl border ${cardBg} space-y-4`}>
            <div className={`flex items-center justify-between border-b pb-3 ${isDarkMode ? 'border-slate-700/60' : 'border-slate-200'}`}>
              <div className="flex items-center gap-2">
                <TrainIcon className="w-5 h-5 text-blue-500" />
                <span className="font-mono font-bold text-base">{selectedTrain.number}</span>
                <span className="text-sm font-bold">{selectedTrain.name}</span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                {selectedTrain.status}
              </span>
            </div>

            {/* Speeds & Distance */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className={`p-3 rounded-xl border ${innerBg} space-y-1`}>
                <span className={`${textMuted} block flex items-center gap-1`}>
                  <Gauge className="w-3.5 h-3.5 text-blue-500" />
                  Current Speed
                </span>
                <span className="text-xl font-extrabold text-blue-600 dark:text-blue-400 font-mono">{selectedTrain.currentSpeed} km/h</span>
              </div>
              <div className={`p-3 rounded-xl border ${innerBg} space-y-1`}>
                <span className={`${textMuted} block flex items-center gap-1`}>
                  <Compass className="w-3.5 h-3.5 text-amber-500" />
                  Avg Speed
                </span>
                <span className="text-xl font-extrabold font-mono">{selectedTrain.avgSpeed} km/h</span>
              </div>
            </div>

            {/* Current & Next Station */}
            <div className="space-y-2 text-xs">
              <div className={`p-3 rounded-xl border ${innerBg} flex items-center justify-between`}>
                <div>
                  <span className={`${textMuted} text-[10px] uppercase tracking-wider block font-semibold`}>Current Station</span>
                  <span className="font-bold">{selectedTrain.currentStation} ({selectedTrain.currentStationCode})</span>
                </div>
                <MapPin className="w-4 h-4 text-emerald-500" />
              </div>
              <div className={`p-3 rounded-xl border ${innerBg} flex items-center justify-between`}>
                <div>
                  <span className={`${textMuted} text-[10px] uppercase tracking-wider block font-semibold`}>Next Station</span>
                  <span className="font-bold">{selectedTrain.nextStation} ({selectedTrain.nextStationCode})</span>
                  <span className="text-[10px] text-blue-600 dark:text-blue-400 block font-mono font-semibold">{selectedTrain.distanceToNextKm} km remaining</span>
                </div>
                <Clock className="w-4 h-4 text-amber-500" />
              </div>
            </div>

            {/* Signal & Telemetry Status */}
            <div className={`pt-2 border-t space-y-2 text-xs ${isDarkMode ? 'border-slate-700/60' : 'border-slate-200'}`}>
              <div className="flex items-center justify-between">
                <span className={`flex items-center gap-1.5 ${textMuted}`}>
                  <RadioTower className="w-3.5 h-3.5 text-emerald-500" />
                  Signal Status
                </span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400 font-mono">Green Corridor</span>
              </div>
              <div className="flex items-center justify-between">
                <span className={`flex items-center gap-1.5 ${textMuted}`}>
                  <Radio className="w-3.5 h-3.5 text-blue-500" />
                  GPS Lock
                </span>
                <span className="font-bold font-mono">NavIC 12 Satellites</span>
              </div>
              <div className="flex items-center justify-between">
                <span className={`flex items-center gap-1.5 ${textMuted}`}>
                  <ShieldCheck className="w-3.5 h-3.5 text-purple-500" />
                  Loco Pilot
                </span>
                <span className="font-semibold">{selectedTrain.driverName}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Map & Telemetry Dashboard (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className={`p-5 rounded-2xl border ${cardBg} space-y-4`}>
            <div className={`flex items-center justify-between border-b pb-3 ${isDarkMode ? 'border-slate-700/60' : 'border-slate-200'}`}>
              <h2 className="text-base font-bold flex items-center gap-2">
                <Zap className="w-4 h-4 text-blue-500" />
                <span>Live Route Telemetry Map</span>
              </h2>
              <span className={`text-xs font-mono ${textMuted}`}>Coordinates: {selectedTrain.coordinates.join(', ')}</span>
            </div>

            <RailwayMap
              selectedTrain={selectedTrain}
              allTrains={mockTrains}
              onSelectTrain={setSelectedTrain}
            />

            {/* Route Stations Timeline Checklist */}
            <div className="pt-2">
              <h3 className={`text-xs font-bold uppercase tracking-wider mb-3 ${textMuted}`}>Route Station Telemetry Checklist</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {selectedTrain.routeStations.map((st, i) => (
                  <div
                    key={i}
                    className={`p-2.5 rounded-xl border text-xs ${
                      st.status === 'passed'
                        ? isDarkMode ? 'bg-[#08111F]/60 border-slate-700/40 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-500'
                        : st.status === 'current'
                        ? 'bg-blue-600/10 border-blue-500/50 text-blue-600 dark:text-blue-300 font-bold'
                        : cardBg
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold">
                      <span>{st.stationCode}</span>
                      <span className={`text-[10px] ${textMuted}`}>{st.scheduledArrival}</span>
                    </div>
                    <div className="text-[11px] truncate">{st.stationName}</div>
                    <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono mt-1 font-bold">AI: {st.aiPredictedEta}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
