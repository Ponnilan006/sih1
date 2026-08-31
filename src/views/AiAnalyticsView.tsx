import React from 'react';
import {
  Brain,
  TrendingUp,
  BarChart3,
  Activity,
  Zap,
  CheckCircle2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { mockDelayDistribution, mockDelayTrends, mockTopDelayContributors } from '../data/mockRailwayData';

const speedData = [
  { time: '06:00', actualSpeed: 110, expectedSpeed: 110, delay: 0 },
  { time: '07:00', actualSpeed: 115, expectedSpeed: 115, delay: 0 },
  { time: '08:00', actualSpeed: 75, expectedSpeed: 110, delay: 12 },
  { time: '09:00', actualSpeed: 45, expectedSpeed: 100, delay: 25 },
  { time: '10:00', actualSpeed: 72, expectedSpeed: 95, delay: 18 },
  { time: '11:00', actualSpeed: 105, expectedSpeed: 110, delay: 15 },
  { time: '12:00', actualSpeed: 125, expectedSpeed: 130, delay: 10 },
];

const congestionData = [
  { section: 'NDLS-AGC', congestionScore: 78, delayedTrains: 14 },
  { section: 'AGC-GWL', congestionScore: 45, delayedTrains: 6 },
  { section: 'BPL-ET', congestionScore: 88, delayedTrains: 22 },
  { section: 'ET-NGP', congestionScore: 62, delayedTrains: 11 },
  { section: 'NGP-WL', congestionScore: 50, delayedTrains: 8 },
  { section: 'WL-SC', congestionScore: 72, delayedTrains: 16 },
  { section: 'SC-MAS', congestionScore: 68, delayedTrains: 13 },
];

const monthlyPredictionData = [
  { month: 'Jan', predictions: 18200, accuracy: 91.2 },
  { month: 'Feb', predictions: 21400, accuracy: 92.0 },
  { month: 'Mar', predictions: 24100, accuracy: 91.8 },
  { month: 'Apr', predictions: 26800, accuracy: 93.4 },
  { month: 'May', predictions: 28900, accuracy: 94.1 },
];

export const AiAnalyticsView: React.FC = () => {
  return (
    <div className="p-6 space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#132238] p-5 rounded-2xl border border-slate-700/60 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30">
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">AI Analytics & Telemetry</h1>
            <p className="text-xs text-slate-400">Deep neural model metrics, speed trends, and predictive accuracy</p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <div className="bg-[#08111F] px-3.5 py-2 rounded-xl border border-slate-700 text-slate-300 flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            <span>Mean Absolute Error: <strong className="text-emerald-400">1.8 min</strong></span>
          </div>
          <div className="bg-[#08111F] px-3.5 py-2 rounded-xl border border-slate-700 text-slate-300 flex items-center gap-2">
            <Zap className="w-4 h-4 text-blue-400" />
            <span>R² Score: <strong className="text-blue-400">0.964</strong></span>
          </div>
        </div>
      </div>

      {/* Row 1: Speed Trend & ETA Accuracy over time */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Speed Profile vs Expected */}
        <div className="p-5 rounded-2xl bg-[#132238] border border-slate-700/60 shadow-xl space-y-3">
          <div className="flex items-center justify-between border-b border-slate-700/60 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              <span>Speed Profile Trend (Actual vs Scheduled)</span>
            </h3>
            <span className="text-xs text-slate-400 font-mono">km/h</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={speedData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="time" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0B1F3A', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
                <Area type="monotone" dataKey="expectedSpeed" stroke="#94A3B8" fill="#475569" fillOpacity={0.2} strokeDasharray="5 5" name="Scheduled Speed" />
                <Area type="monotone" dataKey="actualSpeed" stroke="#2563EB" fill="#2563EB" fillOpacity={0.3} strokeWidth={2} name="Actual Speed" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: ETA Prediction Accuracy */}
        <div className="p-5 rounded-2xl bg-[#132238] border border-slate-700/60 shadow-xl space-y-3">
          <div className="flex items-center justify-between border-b border-slate-700/60 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>ETA Accuracy Trend (7 Days)</span>
            </h3>
            <span className="text-xs text-emerald-400 font-mono font-bold">92.4% Avg</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockDelayTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="date" stroke="#64748B" fontSize={11} />
                <YAxis domain={[80, 100]} stroke="#64748B" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0B1F3A', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
                <Line type="monotone" dataKey="accuracy" stroke="#22C55E" strokeWidth={3} dot={{ fill: '#22C55E', r: 4 }} name="Accuracy %" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 2: Signal Congestion Analysis & Monthly Predictions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 3: Section Congestion Analysis */}
        <div className="p-5 rounded-2xl bg-[#132238] border border-slate-700/60 shadow-xl space-y-3">
          <div className="flex items-center justify-between border-b border-slate-700/60 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-amber-400" />
              <span>Signal & Section Congestion Index</span>
            </h3>
            <span className="text-xs text-amber-400 font-mono">BPL-ET Peak</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={congestionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="section" stroke="#64748B" fontSize={10} />
                <YAxis stroke="#64748B" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0B1F3A', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
                <Bar dataKey="congestionScore" fill="#F59E0B" radius={[6, 6, 0, 0]} name="Congestion Index (0-100)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Monthly Predictions Volume */}
        <div className="p-5 rounded-2xl bg-[#132238] border border-slate-700/60 shadow-xl space-y-3">
          <div className="flex items-center justify-between border-b border-slate-700/60 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Brain className="w-4 h-4 text-purple-400" />
              <span>Monthly Prediction Volume & Growth</span>
            </h3>
            <span className="text-xs text-purple-400 font-mono">28,900 May</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyPredictionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="month" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0B1F3A', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
                <Bar dataKey="predictions" fill="#8B5CF6" radius={[6, 6, 0, 0]} name="Total Predictions" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
