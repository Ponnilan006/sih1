import React, { useState } from 'react';
import {
  FileText,
  Download,
  FileSpreadsheet,
  Calendar,
  Clock,
  CheckCircle2,
  AlertTriangle,
  TrendingDown,
  Grid,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

const delayBucketData = [
  { range: '0-5m', count: 573, percentage: '64%' },
  { range: '5-15m', count: 165, percentage: '18%' },
  { range: '15-30m', count: 92, percentage: '10%' },
  { range: '30m-60m', count: 42, percentage: '5%' },
  { range: '>60m', count: 24, percentage: '3%' },
];

// 7 Days x 5 Time Intervals Heatmap Data
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const hours = ['04:00', '08:00', '12:00', '16:00', '20:00'];

const heatmapValues: number[][] = [
  [1, 2, 4, 3, 2], // Mon
  [2, 3, 5, 4, 2], // Tue
  [1, 4, 3, 2, 1], // Wed
  [2, 2, 4, 5, 3], // Thu
  [3, 4, 5, 5, 4], // Fri (Peak)
  [2, 3, 4, 3, 2], // Sat
  [1, 2, 3, 2, 1], // Sun
];

const getHeatmapColor = (val: number) => {
  if (val >= 5) return 'bg-red-500 text-white';
  if (val >= 4) return 'bg-amber-500 text-white';
  if (val >= 3) return 'bg-amber-400/80 text-slate-900';
  if (val >= 2) return 'bg-blue-400/60 text-slate-900';
  return 'bg-emerald-500/40 text-emerald-900 dark:text-emerald-200';
};

interface ReportsViewProps {
  isDarkMode: boolean;
}

export const ReportsView: React.FC<ReportsViewProps> = ({ isDarkMode }) => {
  const [isGenerating, setIsGenerating] = useState(false);

  const cardBg = isDarkMode
    ? 'bg-[#132238] border-slate-700/60 text-slate-100 shadow-xl'
    : 'bg-white border-slate-200/90 text-slate-900 shadow-sm';

  const textMuted = isDarkMode ? 'text-slate-400' : 'text-slate-500';

  const handleExport = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      alert('Official Indian Railways Performance Report downloaded successfully!');
    }, 1000);
  };

  return (
    <div className="p-6 space-y-6 pb-12 transition-colors duration-200">
      {/* Top Controls & Filter Bar */}
      <div className={`p-4 rounded-2xl border ${cardBg} flex flex-wrap items-center justify-between gap-4`}>
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-blue-600 text-white font-bold">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight">Performance Reports & Analytics</h1>
            <p className={`text-xs ${textMuted}`}>Indian Railways section delays, timetables & operational audit</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Date Picker Button */}
          <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold ${
            isDarkMode ? 'bg-[#08111F] border-slate-700 text-slate-200' : 'bg-slate-100 border-slate-300 text-slate-700'
          }`}>
            <Calendar className="w-4 h-4 text-blue-500" />
            <span>12 May 2024 - 18 May 2024</span>
          </div>

          <button
            onClick={handleExport}
            disabled={isGenerating}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-all active:scale-95"
          >
            <Download className={`w-4 h-4 ${isGenerating ? 'animate-bounce' : ''}`} />
            <span>{isGenerating ? 'Building PDF...' : 'Download Report'}</span>
          </button>
        </div>
      </div>

      {/* 4 Summary KPI Cards (Matching screenshot 6) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className={`p-4 rounded-2xl border ${cardBg}`}>
          <span className={`text-xs font-semibold ${textMuted} block`}>Total Trains</span>
          <span className="text-3xl font-black font-mono-num block mt-1">896</span>
        </div>

        <div className={`p-4 rounded-2xl border ${cardBg}`}>
          <span className={`text-xs font-semibold ${textMuted} block`}>On Time Trains</span>
          <span className="text-3xl font-black font-mono-num text-emerald-600 dark:text-emerald-400 block mt-1">
            573 <span className="text-sm font-normal">(64%)</span>
          </span>
        </div>

        <div className={`p-4 rounded-2xl border ${cardBg}`}>
          <span className={`text-xs font-semibold ${textMuted} block`}>Delayed Trains</span>
          <span className="text-3xl font-black font-mono-num text-red-500 block mt-1">
            323 <span className="text-sm font-normal">(36%)</span>
          </span>
        </div>

        <div className={`p-4 rounded-2xl border ${cardBg}`}>
          <span className={`text-xs font-semibold ${textMuted} block`}>Avg Delay</span>
          <span className="text-3xl font-black font-mono-num text-amber-500 block mt-1">
            18 <span className="text-sm font-normal text-slate-500">min</span>
          </span>
        </div>
      </div>

      {/* Main Charts Row: Delay Analysis Bar Chart (Left) & Delay Heatmap Grid (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Bar Chart (6 cols): Delay Analysis Buckets */}
        <div className="lg:col-span-6 space-y-4">
          <div className={`p-5 rounded-2xl border ${cardBg}`}>
            <h3 className="text-sm font-bold border-b border-slate-200 dark:border-slate-700/60 pb-3 mb-4">
              Delay Analysis (Duration Buckets)
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={delayBucketData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#334155' : '#E2E8F0'} opacity={0.5} />
                  <XAxis dataKey="range" stroke={isDarkMode ? '#64748B' : '#475569'} fontSize={11} />
                  <YAxis stroke={isDarkMode ? '#64748B' : '#475569'} fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: isDarkMode ? '#0B1F3A' : '#FFF', borderRadius: '8px' }} />
                  <Bar dataKey="count" fill="#2563EB" radius={[6, 6, 0, 0]} name="Train Count" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Grid (6 cols): Delay Heatmap Grid */}
        <div className="lg:col-span-6 space-y-4">
          <div className={`p-5 rounded-2xl border ${cardBg}`}>
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700/60 pb-3 mb-4">
              <h3 className="text-sm font-bold flex items-center gap-2">
                <Grid className="w-4 h-4 text-blue-500" />
                <span>Delay Heatmap (Days vs Hourly Congestion)</span>
              </h3>
              <div className="flex items-center gap-2 text-[10px] font-mono">
                <span className="text-emerald-500 font-bold">Low</span>
                <span className="w-3 h-3 bg-emerald-400 rounded"></span>
                <span className="w-3 h-3 bg-amber-400 rounded"></span>
                <span className="w-3 h-3 bg-red-500 rounded"></span>
                <span className="text-red-500 font-bold">High</span>
              </div>
            </div>

            {/* Interactive Grid Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-center text-xs">
                <thead>
                  <tr className={textMuted}>
                    <th className="py-2 text-left">Day / Hour</th>
                    {hours.map((h) => (
                      <th key={h} className="py-2 px-1 font-mono font-bold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {days.map((day, dIdx) => (
                    <tr key={day}>
                      <td className="py-2 text-left font-bold font-mono">{day}</td>
                      {hours.map((h, hIdx) => {
                        const val = heatmapValues[dIdx][hIdx];
                        return (
                          <td key={hIdx} className="p-1">
                            <div className={`py-2 rounded-lg font-mono font-bold text-xs ${getHeatmapColor(val)}`}>
                              {val * 12}m
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
