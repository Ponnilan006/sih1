import React, { useState } from 'react';
import {
  Shield,
  Upload,
  Cpu,
  Users,
  Database,
  FileSpreadsheet,
  Play,
  CheckCircle2,
  Activity,
  Layers,
  Sparkles,
} from 'lucide-react';

export const AdminPanelView: React.FC = () => {
  const [activeAdminTab, setActiveAdminTab] = useState<'model' | 'upload' | 'users' | 'logs'>('model');
  
  // Model training state
  const [isTraining, setIsTraining] = useState(false);
  const [epochs, setEpochs] = useState(50);
  const [currentEpoch, setCurrentEpoch] = useState(0);
  const [loss, setLoss] = useState(0.42);
  const [accuracy, setAccuracy] = useState(88.4);
  const [trainingComplete, setTrainingComplete] = useState(false);

  // CSV Dropzone state
  const [dragOver, setDragOver] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  const startTrainingSimulation = () => {
    setIsTraining(true);
    setTrainingComplete(false);
    setCurrentEpoch(0);

    let ep = 0;
    const interval = setInterval(() => {
      ep += 1;
      setCurrentEpoch(ep);
      setLoss((prev) => Math.max(0.04, prev - 0.007));
      setAccuracy((prev) => Math.min(96.8, prev + 0.16));

      if (ep >= epochs) {
        clearInterval(interval);
        setIsTraining(false);
        setTrainingComplete(true);
      }
    }, 120);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFileName(e.target.files[0].name);
    }
  };

  return (
    <div className="p-6 space-y-6 pb-12">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#132238] p-5 rounded-2xl border border-slate-700/60 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">Admin System Panel</h1>
            <p className="text-xs text-slate-400">Dataset ingestion, AI model retrainer & prediction logs</p>
          </div>
        </div>

        {/* Admin Navigation Tabs */}
        <div className="flex items-center gap-2 bg-[#08111F] p-1.5 rounded-xl border border-slate-700/60">
          <button
            onClick={() => setActiveAdminTab('model')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
              activeAdminTab === 'model' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>Train AI Model</span>
          </button>
          <button
            onClick={() => setActiveAdminTab('upload')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
              activeAdminTab === 'upload' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Dataset</span>
          </button>
          <button
            onClick={() => setActiveAdminTab('users')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
              activeAdminTab === 'users' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Manage Users</span>
          </button>
          <button
            onClick={() => setActiveAdminTab('logs')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
              activeAdminTab === 'logs' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>Prediction Logs</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Train AI Model Simulation */}
      {activeAdminTab === 'model' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Controls (4 cols) */}
          <div className="lg:col-span-4 p-5 rounded-2xl bg-[#132238] border border-slate-700/60 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white border-b border-slate-700/60 pb-2">
              Hyperparameter Tuning
            </h3>

            <div className="space-y-1.5 text-xs">
              <label className="text-slate-300 font-medium">Training Epochs</label>
              <input
                type="number"
                value={epochs}
                onChange={(e) => setEpochs(Number(e.target.value))}
                className="w-full bg-[#08111F] border border-slate-700 text-slate-100 rounded-xl p-2.5 font-mono focus:outline-none focus:border-purple-500"
                disabled={isTraining}
              />
            </div>

            <div className="space-y-1.5 text-xs">
              <label className="text-slate-300 font-medium">Learning Rate (α)</label>
              <select className="w-full bg-[#08111F] border border-slate-700 text-slate-100 rounded-xl p-2.5 font-mono focus:outline-none">
                <option value="0.001">0.001 (Adam Optimizer)</option>
                <option value="0.0005">0.0005</option>
                <option value="0.01">0.01 (SGD)</option>
              </select>
            </div>

            <div className="space-y-1.5 text-xs">
              <label className="text-slate-300 font-medium">Architecture Backbone</label>
              <select className="w-full bg-[#08111F] border border-slate-700 text-slate-100 rounded-xl p-2.5 font-mono focus:outline-none">
                <option>XGBoost + Bidirectional LSTM Hybrid</option>
                <option>Graph Attention Network (GAT)</option>
                <option>Random Forest Regressor</option>
              </select>
            </div>

            <button
              onClick={startTrainingSimulation}
              disabled={isTraining}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 transition-all active:scale-95"
            >
              <Play className={`w-4 h-4 ${isTraining ? 'animate-spin' : ''}`} />
              <span>{isTraining ? 'Training Neural Net...' : 'Start AI Model Training'}</span>
            </button>
          </div>

          {/* Real-time Training Progress & Metrics (8 cols) */}
          <div className="lg:col-span-8 p-5 rounded-2xl bg-[#132238] border border-slate-700/60 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-700/60 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-purple-400" />
                <span>Live Epoch Training Telemetry</span>
              </h3>
              <span className="text-xs text-slate-400 font-mono">
                Epoch {currentEpoch} / {epochs}
              </span>
            </div>

            {/* Epoch Progress Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-300 font-mono">
                <span>Training Progress</span>
                <span>{Math.round((currentEpoch / epochs) * 100)}%</span>
              </div>
              <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700">
                <div
                  className="h-full bg-gradient-to-r from-purple-600 via-blue-500 to-emerald-400 rounded-full transition-all duration-150"
                  style={{ width: `${(currentEpoch / epochs) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Telemetry Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-[#08111F]/70 border border-slate-700/50 space-y-1">
                <span className="text-slate-400 text-xs block">Cross-Entropy Loss</span>
                <span className="text-2xl font-extrabold text-purple-400 font-mono">{loss.toFixed(4)}</span>
              </div>
              <div className="p-4 rounded-xl bg-[#08111F]/70 border border-slate-700/50 space-y-1">
                <span className="text-slate-400 text-xs block">Validation Accuracy</span>
                <span className="text-2xl font-extrabold text-emerald-400 font-mono">{accuracy.toFixed(1)}%</span>
              </div>
              <div className="p-4 rounded-xl bg-[#08111F]/70 border border-slate-700/50 space-y-1 col-span-2 sm:col-span-1">
                <span className="text-slate-400 text-xs block">Status</span>
                <span className="text-sm font-bold text-white block mt-1">
                  {isTraining ? 'Converging Weights...' : trainingComplete ? 'Model Deployed (v2.5)' : 'Idle'}
                </span>
              </div>
            </div>

            {trainingComplete && (
              <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-400 text-xs flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span className="font-bold">Model v2.5 successfully deployed to Indian Railways Inference Cluster!</span>
                </div>
                <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Upload Dataset CSV Dropzone */}
      {activeAdminTab === 'upload' && (
        <div className="p-6 rounded-2xl bg-[#132238] border border-slate-700/60 shadow-xl space-y-4 max-w-2xl mx-auto text-center">
          <h3 className="text-lg font-bold text-white">Upload Historical Railway Telemetry Dataset</h3>
          <p className="text-xs text-slate-400">Drag & drop CSV files containing station arrival logs, signal states, and weather telemetry.</p>

          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                setUploadedFileName(e.dataTransfer.files[0].name);
              }
            }}
            className={`p-10 border-2 border-dashed rounded-2xl transition-all flex flex-col items-center justify-center gap-3 cursor-pointer ${
              dragOver ? 'border-purple-500 bg-purple-950/20' : 'border-slate-700 hover:border-slate-500 bg-[#08111F]/50'
            }`}
          >
            <FileSpreadsheet className="w-12 h-12 text-purple-400" />
            <div className="text-xs text-slate-300">
              <span className="font-bold text-white">Click to browse</span> or drag & drop CSV file
            </div>
            <span className="text-[11px] text-slate-500">Supports .csv, .json up to 250MB</span>
            <input type="file" accept=".csv,.json" onChange={handleFileUpload} className="hidden" id="file-drop" />
            <label htmlFor="file-drop" className="px-4 py-2 rounded-xl bg-purple-600 text-white font-bold text-xs cursor-pointer hover:bg-purple-500">
              Choose File
            </label>
          </div>

          {uploadedFileName && (
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-xs text-emerald-400 flex items-center justify-between">
              <span>File Ingested: <strong>{uploadedFileName}</strong> (124,500 rows parsed)</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Users */}
      {activeAdminTab === 'users' && (
        <div className="p-5 rounded-2xl bg-[#132238] border border-slate-700/60 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white">Registered Control Room Operators</h3>
          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-400 border-b border-slate-700">
                  <th className="py-2">User ID</th>
                  <th className="py-2">Name</th>
                  <th className="py-2">Role</th>
                  <th className="py-2">Zone Access</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/40">
                <tr>
                  <td className="py-3 font-mono font-bold text-purple-400">USR-1092</td>
                  <td className="py-3 font-bold text-white">Admin Control Room</td>
                  <td className="py-3 text-slate-300">System Admin</td>
                  <td className="py-3 text-slate-300">ALL ZONES</td>
                  <td className="py-3 text-emerald-400 font-bold">Active</td>
                </tr>
                <tr>
                  <td className="py-3 font-mono font-bold text-purple-400">USR-2041</td>
                  <td className="py-3 font-bold text-white">R. K. Sharma (Section Controller)</td>
                  <td className="py-3 text-slate-300">WCR Controller</td>
                  <td className="py-3 text-slate-300">WCR - West Central</td>
                  <td className="py-3 text-emerald-400 font-bold">Active</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 4: Logs */}
      {activeAdminTab === 'logs' && (
        <div className="p-5 rounded-2xl bg-[#132238] border border-slate-700/60 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white">Inference Prediction Execution Logs</h3>
          <div className="p-4 rounded-xl bg-[#08111F] font-mono text-xs text-slate-300 space-y-1.5 h-64 overflow-y-auto custom-scrollbar border border-slate-800">
            <div className="text-emerald-400">[2024-05-18 10:30:42] [INFO] Inference request for Train #12678 (NDLS-MAS). Processing 7 waypoints...</div>
            <div className="text-blue-400">[2024-05-18 10:30:42] [DEBUG] XGBoost feature vector constructed: SignalHalt=8, RainMm=12, LocoWeight=820t.</div>
            <div className="text-emerald-400">[2024-05-18 10:30:43] [SUCCESS] Predicted ETA for ET: 11:33 AM (+18m delay, confidence 91.2%).</div>
            <div className="text-emerald-400">[2024-05-18 10:30:43] [SUCCESS] Output broadcast to WebSocket clients on topic /irctc/12678.</div>
          </div>
        </div>
      )}
    </div>
  );
};
