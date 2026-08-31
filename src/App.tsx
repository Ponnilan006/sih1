import React, { useState } from 'react';
import { Sidebar, NavTab } from './components/Sidebar';
import { Header } from './components/Header';
import { TrainSearchModal } from './components/TrainSearchModal';
import { mockTrains, mockAlerts } from './data/mockRailwayData';
import { Train } from './types/railway';

// Import Views
import { DashboardView } from './views/DashboardView';
import { LiveTrackingView } from './views/LiveTrackingView';
import { EtaPredictionView } from './views/EtaPredictionView';
import { AiAnalyticsView } from './views/AiAnalyticsView';
import { DelayAnalysisView } from './views/DelayAnalysisView';
import { AlertsView } from './views/AlertsView';
import { ReportsView } from './views/ReportsView';
import { TrainsView } from './views/TrainsView';
import { StationsView } from './views/StationsView';
import { AdminPanelView } from './views/AdminPanelView';
import { SettingsView } from './views/SettingsView';

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [selectedTrain, setSelectedTrain] = useState<Train>(mockTrains[0]);
  const [selectedZone, setSelectedZone] = useState<string>('ALL');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [isMobileOpen, setIsMobileOpen] = useState<boolean>(false);

  const unacknowledgedAlertsCount = mockAlerts.filter((a) => !a.acknowledged).length;

  return (
    <div className={`flex h-screen overflow-hidden font-sans selection:bg-blue-600 selection:text-white ${
      isDarkMode ? 'bg-[#08111F] text-slate-100 dark' : 'bg-[#F1F5F9] text-slate-900'
    }`}>
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        alertCount={unacknowledgedAlertsCount}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Control Room Header */}
        <Header
          onSearchClick={() => setIsSearchOpen(true)}
          selectedZone={selectedZone}
          setSelectedZone={setSelectedZone}
          alertCount={unacknowledgedAlertsCount}
          onOpenAlerts={() => setActiveTab('alerts')}
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
          setIsMobileOpen={setIsMobileOpen}
        />

        {/* View Switcher Container */}
        <main className="flex-1 overflow-y-auto custom-scrollbar p-3 sm:p-6">
          {activeTab === 'dashboard' && (
            <DashboardView
              setActiveTab={setActiveTab}
              selectedTrain={selectedTrain}
              setSelectedTrain={setSelectedTrain}
              isDarkMode={isDarkMode}
            />
          )}
          {activeTab === 'tracking' && (
            <LiveTrackingView
              selectedTrain={selectedTrain}
              setSelectedTrain={setSelectedTrain}
              isDarkMode={isDarkMode}
            />
          )}
          {activeTab === 'prediction' && (
            <EtaPredictionView
              selectedTrain={selectedTrain}
              setSelectedTrain={setSelectedTrain}
            />
          )}
          {activeTab === 'analytics' && <AiAnalyticsView />}
          {activeTab === 'delays' && <DelayAnalysisView />}
          {activeTab === 'alerts' && <AlertsView isDarkMode={isDarkMode} />}
          {activeTab === 'reports' && <ReportsView isDarkMode={isDarkMode} />}
          {activeTab === 'trains' && (
            <TrainsView
              onSelectTrain={(t) => {
                setSelectedTrain(t);
                setActiveTab('tracking');
              }}
            />
          )}
          {activeTab === 'stations' && <StationsView />}
          {activeTab === 'admin' && <AdminPanelView />}
          {activeTab === 'settings' && <SettingsView />}
        </main>
      </div>

      {/* Global Command+K Train Finder Modal */}
      <TrainSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        trains={mockTrains}
        onSelectTrain={(t) => {
          setSelectedTrain(t);
          setActiveTab('tracking');
        }}
      />
    </div>
  );
}

export default App;
