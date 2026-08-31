import React, { useState } from 'react';
import {
  Timer,
  RefreshCw,
  Search,
  Sparkles,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  Zap,
} from 'lucide-react';
import { Train } from '../types/railway';
import { mockTrains } from '../data/mockRailwayData';

interface EtaPredictionViewProps {
  selectedTrain: Train;
  setSelectedTrain: (t: Train) => void;
}

export const EtaPredictionView: React.FC<EtaPredictionViewProps> = ({
  selectedTrain,
  setSelectedTrain,
}) => {
  const [isRecalculating, setIsRecalculating] = useState(false);
  const [signalDelayOverride, setSignalDelayOverride] = useState(5);
  const [weatherSeverity, setWeatherSeverity] = useState(2);

  const handleSimulateAi = () => {
    setIsRecalculating(true);
    setTimeout(() => {
      setIsRecalculating(false);
    }, 800);
  };

  return (
    <div className="p-6 space-y-6 pb-12">
      {/* Top Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#132238] p-5 rounded-2xl border border-slate-700/60 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
            <Timer className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              <span>ETA Prediction Engine</span>
              <span className="px-2.5 py-0.5 rounded-full text-xs bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-mono">
                XGBoost + LSTM Model v2.4
              </span>
            </h1>
            <p className="text-xs text-slate-400">Dynamic AI Forecast of Expected Time of Arrival with real-time parameter tuning</p>
          </div>
        </div>

        {/* Refresh Prediction Action */}
        <button
          onClick={handleSimulateAi}
          disabled={isRecalculating}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs shadow-lg shadow-blue-600/30 transition-all active:scale-95"
        >
          <RefreshCw className={`w-4 h-4 ${isRecalculating ? 'animate-spin' : ''}`} />
          <span>{isRecalculating ? 'Re-running Inference...' : 'Refresh Prediction'}</span>
        </button>
      </div>

      {/* Main Grid: Parameter Controls (Left) & Station-wise Table (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (4 cols): Train Selector & AI Simulation Controls */}
        <div className="lg:col-span-4 space-y-4">
          {/* Select Train */}
          <div className="p-5 rounded-2xl bg-[#132238] border border-slate-700/60 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-700/60 pb-2">
              <Search className="w-4 h-4 text-blue-400" />
              <span>Select Train</span>
            </h3>
            <select
              value={selectedTrain.id}
              onChange={(e) => {
                const found = mockTrains.find((t) => t.id === e.target.value);
                if (found) setSelectedTrain(found);
              }}
              className="w-full bg-[#08111F] border border-slate-700/70 text-slate-200 text-xs rounded-xl p-3 focus:outline-none focus:border-blue-500 cursor-pointer font-bold"
            >
              {mockTrains.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.number} - {t.name} ({t.originCode} → {t.destinationCode})
                </option>
              ))}
            </select>

            <div className="p-3 rounded-xl bg-[#08111F]/60 border border-slate-700/40 text-xs space-y-1.5">
              <div className="flex items-center justify-between text-slate-300">
                <span>Train Type:</span>
                <strong className="text-blue-400 font-mono">{selectedTrain.type}</strong>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Current Status:</span>
                <strong className="text-amber-400">{selectedTrain.status}</strong>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Overall Delay:</span>
                <strong className="text-red-400 font-mono">+{selectedTrain.overallDelayMinutes + signalDelayOverride} min</strong>
              </div>
            </div>
          </div>

          {/* AI Parameter Tuner */}
          <div className="p-5 rounded-2xl bg-[#132238] border border-slate-700/60 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-700/60 pb-2">
              <Sliders className="w-4 h-4 text-purple-400" />
              <span>AI Parameter Simulation</span>
            </h3>

            {/* Slider 1: Simulated Signal Halt */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>Simulated Signal Delay:</span>
                <span className="font-mono font-bold text-amber-400">+{signalDelayOverride} min</span>
              </div>
              <input
                type="range"
                min="0"
                max="30"
                value={signalDelayOverride}
                onChange={(e) => setSignalDelayOverride(Number(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer"
              />
            </div>

            {/* Slider 2: Weather Fog Severity */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>Weather Fog / Rain Severity:</span>
                <span className="font-mono font-bold text-blue-400">Level {weatherSeverity}/5</span>
              </div>
              <input
                type="range"
                min="0"
                max="5"
                value={weatherSeverity}
                onChange={(e) => setWeatherSeverity(Number(e.target.value))}
                className="w-full accent-purple-500 cursor-pointer"
              />
            </div>

            <div className="p-3 rounded-xl bg-purple-950/20 border border-purple-500/30 text-[11px] text-purple-300 flex items-start gap-2">
              <Zap className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
              <span>
                Adjusting parameters instantly recalculates downstream station arrival probabilities using trained neural network weights.
              </span>
            </div>
          </div>
        </div>

        {/* Right Column (8 cols): Station-wise Prediction Table */}
        <div className="lg:col-span-8 space-y-4">
          <div className="p-5 rounded-2xl bg-[#132238] border border-slate-700/60 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-700/60 pb-3">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span>Station-wise ETA Prediction Table</span>
                  <Sparkles className="w-4 h-4 text-amber-400" />
                </h3>
                <p className="text-xs text-slate-400">Station timeline with AI confidence & delay impact</p>
              </div>
              <span className="text-xs text-emerald-400 font-mono font-semibold">
                Overall AI Confidence: {selectedTrain.confidencePercent}%
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="text-slate-400 border-b border-slate-700/60 text-[11px] font-semibold uppercase tracking-wider">
                    <th className="py-3 px-2">Station Code & Name</th>
                    <th className="py-3 px-2">Scheduled</th>
                    <th className="py-3 px-2">AI Predicted ETA</th>
                    <th className="py-3 px-2">Delay Impact</th>
                    <th className="py-3 px-2">Platform</th>
                    <th className="py-3 px-2 text-right">Confidence</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/40">
                  {selectedTrain.routeStations.map((st, i) => {
                    const adjustedDelay = st.delayMinutes + (st.status !== 'passed' ? signalDelayOverride : 0);
                    return (
                      <tr
                        key={i}
                        className={`hover:bg-[#1B2D4A]/60 transition-colors ${
                          st.status === 'current' ? 'bg-blue-900/30' : ''
                        }`}
                      >
                        <td className="py-3 px-2 font-medium text-slate-200">
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-2.5 h-2.5 rounded-full ${
                                st.status === 'passed'
                                  ? 'bg-slate-500'
                                  : st.status === 'current'
                                  ? 'bg-emerald-400 animate-ping'
                                  : 'bg-blue-500'
                              }`}
                            ></span>
                            <div>
                              <span className="font-bold font-mono text-sm text-slate-100">{st.stationCode}</span>
                              <span className="text-[11px] text-slate-400 block">{st.stationName}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-2 font-mono-num text-slate-300">{st.scheduledArrival}</td>
                        <td className="py-3 px-2 font-mono-num font-bold text-emerald-400 text-sm">
                          {st.aiPredictedEta}
                        </td>
                        <td className="py-3 px-2 font-mono-num">
                          {adjustedDelay > 0 ? (
                            <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">
                              +{adjustedDelay} min
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                              On Time
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-2 text-slate-300 font-mono">{st.platform || 'PF 1'}</td>
                        <td className="py-3 px-2 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <span className="font-mono text-xs text-slate-200 font-bold">
                              {st.confidencePercent}%
                            </span>
                            <div className="w-16 h-2 bg-slate-800 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-emerald-400 rounded-full"
                                style={{ width: `${st.confidencePercent}%` }}
                              ></div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
