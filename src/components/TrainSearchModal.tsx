import React, { useState, useEffect } from 'react';
import { Search, X, Train as TrainIcon, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import { Train } from '../types/railway';

interface TrainSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  trains: Train[];
  onSelectTrain: (train: Train) => void;
}

export const TrainSearchModal: React.FC<TrainSearchModalProps> = ({
  isOpen,
  onClose,
  trains,
  onSelectTrain,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        isOpen ? onClose() : null;
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredTrains = trains.filter(
    (t) =>
      t.number.toLowerCase().includes(query.toLowerCase()) ||
      t.name.toLowerCase().includes(query.toLowerCase()) ||
      t.origin.toLowerCase().includes(query.toLowerCase()) ||
      t.destination.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-black/70 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-[#0B1F3A] border border-slate-700/60 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-700/50 flex items-center gap-3 bg-[#08111F]">
          <Search className="w-5 h-5 text-blue-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search train by number, name, or station (e.g. 12678, Rajdhani, Chennai)..."
            className="flex-1 bg-transparent text-slate-100 placeholder-slate-400 focus:outline-none text-base font-medium"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-200 bg-slate-800/60 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-2 custom-scrollbar">
          {filteredTrains.length === 0 ? (
            <div className="p-8 text-center text-slate-400 space-y-2">
              <TrainIcon className="w-10 h-10 mx-auto text-slate-600" />
              <p className="font-medium text-slate-300">No matching train found</p>
              <p className="text-xs text-slate-500">Try searching for "12678", "Vande Bharat", or "NDLS"</p>
            </div>
          ) : (
            filteredTrains.map((train) => (
              <button
                key={train.id}
                onClick={() => {
                  onSelectTrain(train);
                  onClose();
                }}
                className="w-full text-left p-3.5 rounded-xl bg-[#132238]/60 hover:bg-[#1B2D4A] border border-slate-700/40 hover:border-blue-500/40 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <TrainIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-blue-400 text-sm group-hover:text-blue-300">
                        {train.number}
                      </span>
                      <span className="font-bold text-slate-100 text-sm">{train.name}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                        {train.type}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
                      <span>{train.origin} ({train.originCode})</span>
                      <ArrowRight className="w-3 h-3 text-slate-500" />
                      <span>{train.destination} ({train.destinationCode})</span>
                    </div>
                  </div>
                </div>

                <div className="text-right space-y-1">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      train.status === 'On Time'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    }`}
                  >
                    {train.status} {train.overallDelayMinutes > 0 ? `(+${train.overallDelayMinutes}m)` : ''}
                  </span>
                  <div className="flex items-center justify-end gap-1 text-[11px] text-slate-400">
                    <ShieldCheck className="w-3 h-3 text-emerald-400" />
                    <span>{train.confidencePercent}% Confidence</span>
                  </div>
                </div>
              </button>
            ))
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-[#08111F] border-t border-slate-700/50 flex items-center justify-between text-xs text-slate-400 px-4">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-blue-400" />
            <span>AI Real-time ETA Telemetry Active</span>
          </div>
          <span className="text-[11px] text-slate-500">Press ESC to exit</span>
        </div>
      </div>
    </div>
  );
};
