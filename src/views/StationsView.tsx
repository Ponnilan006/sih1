import React, { useState } from 'react';
import { Building2, Search, Activity, Layers, Train as TrainIcon, Gauge } from 'lucide-react';
import { mockStations } from '../data/mockRailwayData';

export const StationsView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = mockStations.filter(
    (s) =>
      s.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.zone.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6 pb-12">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#132238] p-5 rounded-2xl border border-slate-700/60 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">Station Master Directory</h1>
            <p className="text-xs text-slate-400">Junction capacity, track occupancy & live platform congestion</p>
          </div>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search station or zone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-[#08111F] border border-slate-700 text-slate-200 text-xs rounded-xl pl-9 pr-4 py-2 focus:outline-none focus:border-blue-500 w-64"
          />
        </div>
      </div>

      {/* Station Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((st) => (
          <div
            key={st.code}
            className="p-5 rounded-2xl bg-[#132238] border border-slate-700/60 shadow-xl space-y-4 hover:border-purple-500/50 transition-all"
          >
            <div className="flex items-center justify-between border-b border-slate-700/60 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-extrabold text-purple-400 text-lg">{st.code}</span>
                  <span className="text-xs px-2 py-0.5 rounded bg-purple-950/40 text-purple-300 border border-purple-500/30 font-mono">
                    {st.zone} Zone
                  </span>
                </div>
                <h3 className="font-bold text-white text-base">{st.name}</h3>
                <span className="text-[11px] text-slate-400">{st.state}</span>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-slate-400 block">Congestion</span>
                <span
                  className={`text-base font-extrabold font-mono ${
                    st.congestionIndex > 80
                      ? 'text-red-400'
                      : st.congestionIndex > 60
                      ? 'text-amber-400'
                      : 'text-emerald-400'
                  }`}
                >
                  {st.congestionIndex}%
                </span>
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-2.5 rounded-xl bg-[#08111F]/60 border border-slate-700/40">
                <span className="text-[10px] text-slate-400 block">Platforms</span>
                <span className="font-bold text-white font-mono text-sm">{st.platforms} PF</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#08111F]/60 border border-slate-700/40">
                <span className="text-[10px] text-slate-400 block">Tracks</span>
                <span className="font-bold text-white font-mono text-sm">{st.tracksCount}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#08111F]/60 border border-slate-700/40">
                <span className="text-[10px] text-slate-400 block">Incoming</span>
                <span className="font-bold text-blue-400 font-mono text-sm">{st.incomingCount} Trains</span>
              </div>
            </div>

            {/* Congestion Gauge Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>Yard Track Capacity</span>
                <span className="font-mono text-slate-200">{st.congestionIndex}/100</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    st.congestionIndex > 80
                      ? 'bg-red-500'
                      : st.congestionIndex > 60
                      ? 'bg-amber-500'
                      : 'bg-emerald-500'
                  }`}
                  style={{ width: `${st.congestionIndex}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
