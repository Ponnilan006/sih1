import React, { useState } from 'react';
import { Train as TrainIcon, Search, ArrowRight, ShieldCheck, User, Compass, Gauge } from 'lucide-react';
import { mockTrains } from '../data/mockRailwayData';
import { Train } from '../types/railway';

interface TrainsViewProps {
  onSelectTrain: (t: Train) => void;
}

export const TrainsView: React.FC<TrainsViewProps> = ({ onSelectTrain }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');

  const filtered = mockTrains.filter((t) => {
    const matchesSearch =
      t.number.includes(searchQuery) ||
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.destination.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === 'ALL' || t.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="p-6 space-y-6 pb-12">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#132238] p-5 rounded-2xl border border-slate-700/60 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
            <TrainIcon className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">Active Train Directory</h1>
            <p className="text-xs text-slate-400">Coaching train fleet status, loco pilots & route progress</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search train..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-[#08111F] border border-slate-700 text-slate-200 text-xs rounded-xl pl-9 pr-4 py-2 focus:outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-[#08111F] border border-slate-700 text-slate-200 text-xs rounded-xl px-3 py-2 focus:outline-none cursor-pointer"
          >
            <option value="ALL">All Categories</option>
            <option value="Rajdhani">Rajdhani Express</option>
            <option value="Vande Bharat">Vande Bharat Express</option>
            <option value="Shatabdi">Shatabdi Express</option>
            <option value="Duronto">Duronto Express</option>
            <option value="Superfast">Superfast / Express</option>
          </select>
        </div>
      </div>

      {/* Train Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((t) => (
          <div
            key={t.id}
            className="p-5 rounded-2xl bg-[#132238] border border-slate-700/60 shadow-xl space-y-4 hover:border-blue-500/50 transition-all flex flex-col justify-between group"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-700/60 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold text-sm">
                    <TrainIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono font-bold text-blue-400 text-sm block">{t.number}</span>
                    <h3 className="font-bold text-white text-base leading-tight">{t.name}</h3>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-800 text-slate-300 border border-slate-700">
                  {t.type}
                </span>
              </div>

              {/* Origin to Destination */}
              <div className="mt-3 p-3 rounded-xl bg-[#08111F]/60 border border-slate-700/40 text-xs flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 block">Origin</span>
                  <span className="font-bold text-slate-100">{t.origin} ({t.originCode})</span>
                </div>
                <ArrowRight className="w-4 h-4 text-blue-400" />
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block">Destination</span>
                  <span className="font-bold text-slate-100">{t.destination} ({t.destinationCode})</span>
                </div>
              </div>

              {/* Status & Speed */}
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-[#08111F]/40 border border-slate-700/30">
                  <span className="text-[10px] text-slate-400 block">Current Status</span>
                  <span
                    className={`font-bold text-xs ${
                      t.status === 'On Time' ? 'text-emerald-400' : 'text-amber-400'
                    }`}
                  >
                    {t.status} ({t.overallDelayMinutes > 0 ? `+${t.overallDelayMinutes}m` : '0m'})
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-[#08111F]/40 border border-slate-700/30">
                  <span className="text-[10px] text-slate-400 block">Telemetry Speed</span>
                  <span className="font-bold text-xs font-mono text-blue-400">{t.currentSpeed} km/h</span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-700/40">
                <span className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  <span>Loco Pilot: <strong className="text-slate-200">{t.driverName}</strong></span>
                </span>
                <span className="flex items-center gap-1 text-emerald-400 font-mono text-[11px]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {t.confidencePercent}% AI
                </span>
              </div>
            </div>

            <button
              onClick={() => onSelectTrain(t)}
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-blue-600/20"
            >
              <span>Track Train Telemetry</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
