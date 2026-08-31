import React, { useState } from 'react';
import {
  TrendingDown,
  CloudRain,
  Radio,
  Wrench,
  Gauge,
  AlertTriangle,
  Filter,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { mockTopDelayContributors } from '../data/mockRailwayData';

const detailedReasons = [
  {
    category: 'Signal Halt',
    percentage: 40,
    trainsAffected: 51,
    avgDelayMinutes: 14,
    color: '#EF4444',
    icon: Radio,
    primaryLocations: ['Itarsi Jn (ET) Outer', 'Bhopal (BPL) Yard', 'Nagpur (NGP) Bypass'],
    remediation: 'Automated signal priority overrides deployed',
  },
  {
    category: 'Congestion',
    percentage: 30,
    trainsAffected: 38,
    avgDelayMinutes: 18,
    color: '#F59E0B',
    icon: AlertTriangle,
    primaryLocations: ['Vijayawada (BZA)', 'Howrah (HWH) Approach', 'Mumbai CSMT Suburban Line'],
    remediation: 'Diverting non-essential freight rakes to loop line',
  },
  {
    category: 'Weather / Rain / Fog',
    percentage: 20,
    trainsAffected: 26,
    avgDelayMinutes: 22,
    color: '#2563EB',
    icon: CloudRain,
    primaryLocations: ['Gudur - Tenali Section', 'Kanpur - Prayagraj Fog Belt'],
    remediation: 'Thermal Fog Pass devices active on locos',
  },
  {
    category: 'Speed Restrictions',
    percentage: 10,
    trainsAffected: 13,
    avgDelayMinutes: 8,
    color: '#8B5CF6',
    icon: Gauge,
    primaryLocations: ['Katpadi - Jolarpettai (30 km/h TSR)', 'Gwalior Curved Track'],
    remediation: 'Track ballast packing underway',
  },
];

export const DelayAnalysisView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <div className="p-6 space-y-6 pb-12">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#132238] p-5 rounded-2xl border border-slate-700/60 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-amber-600/20 text-amber-400 border border-amber-500/30">
            <TrendingDown className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">Root Cause Delay Analysis</h1>
            <p className="text-xs text-slate-400">Deep-dive breakdown of delay causes across Indian Railway corridors</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
              selectedCategory === null
                ? 'bg-blue-600 text-white'
                : 'bg-[#08111F] text-slate-300 hover:bg-[#1B2D4A]'
            }`}
          >
            All Causes
          </button>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Chart (5 cols): Pie Chart of Delay Reasons */}
        <div className="lg:col-span-5 p-5 rounded-2xl bg-[#132238] border border-slate-700/60 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white border-b border-slate-700/60 pb-2">
            Delay Reason Share (% Share)
          </h3>
          <div className="h-64 relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={mockTopDelayContributors}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="percentage"
                  onClick={(data) => setSelectedCategory(data.name)}
                >
                  {mockTopDelayContributors.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} cursor="pointer" />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0B1F3A', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {mockTopDelayContributors.map((c, i) => (
              <button
                key={i}
                onClick={() => setSelectedCategory(c.name)}
                className={`p-2 rounded-xl border flex items-center gap-2 text-left transition-all ${
                  selectedCategory === c.name ? 'border-blue-500 bg-blue-900/30' : 'border-slate-700/40 bg-[#08111F]/50'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.color }}></span>
                <div className="flex-1 truncate">
                  <span className="text-slate-200 font-bold block">{c.name}</span>
                  <span className="text-[10px] text-slate-400">{c.percentage}% ({c.count} trains)</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Chart (7 cols): Bar Chart of Average Delay per Cause */}
        <div className="lg:col-span-7 p-5 rounded-2xl bg-[#132238] border border-slate-700/60 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white border-b border-slate-700/60 pb-2">
            Average Delay Duration per Incident (Minutes)
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={detailedReasons}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="category" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0B1F3A', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
                <Bar dataKey="avgDelayMinutes" fill="#2563EB" radius={[6, 6, 0, 0]} name="Avg Delay (min)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detailed Cause Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {detailedReasons.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className={`p-5 rounded-2xl bg-[#132238] border border-slate-700/60 shadow-xl space-y-3 ${
                selectedCategory && selectedCategory !== item.category ? 'opacity-40' : ''
              }`}
            >
              <div className="flex items-center justify-between border-b border-slate-700/60 pb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-800 text-slate-100" style={{ color: item.color }}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">{item.category}</h4>
                    <span className="text-xs text-slate-400">{item.trainsAffected} active trains impacted</span>
                  </div>
                </div>
                <span className="text-xl font-extrabold font-mono" style={{ color: item.color }}>
                  {item.percentage}%
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-slate-400 font-medium block">Key Bottleneck Locations:</span>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {item.primaryLocations.map((loc, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-md bg-[#08111F] border border-slate-700 text-slate-300 font-mono text-[10px]">
                        {loc}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-700/40 flex items-center justify-between text-slate-300">
                  <span className="text-slate-400">AI Remediation Protocol:</span>
                  <span className="text-emerald-400 font-semibold text-[11px]">{item.remediation}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
