import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Train } from '../types/railway';

interface RailwayMapProps {
  selectedTrain: Train;
  allTrains: Train[];
  onSelectTrain: (train: Train) => void;
}

// Custom SVG Icons for Train and Stations
const createTrainIcon = (status: string) => {
  const color = status === 'On Time' ? '#22C55E' : status === 'Slight Delay' ? '#F59E0B' : '#EF4444';
  return L.divIcon({
    className: 'custom-train-marker',
    html: `
      <div style="position: relative; display: flex; align-items: center; justify-content: center;">
        <div style="position: absolute; width: 36px; height: 36px; background: ${color}33; border-radius: 50%; animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
        <div style="position: relative; width: 28px; height: 28px; background: #0B1F3A; border: 2px solid ${color}; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 12px ${color}aa;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <rect x="4" y="3" width="16" height="16" rx="2"/>
            <path d="M4 11h16"/>
            <path d="M12 3v8"/>
            <path d="m8 19-2 3"/>
            <path d="m18 22-2-3"/>
            <circle cx="8" cy="15" r="1"/>
            <circle cx="16" cy="15" r="1"/>
          </svg>
        </div>
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  });
};

const createStationIcon = (status: 'passed' | 'current' | 'upcoming') => {
  const color = status === 'passed' ? '#2563EB' : status === 'current' ? '#22C55E' : '#64748B';
  const size = status === 'current' ? 14 : 10;
  return L.divIcon({
    className: 'custom-station-marker',
    html: `
      <div style="width: ${size}px; height: ${size}px; background: ${color}; border: 2px solid white; border-radius: 50%; box-shadow: 0 0 8px ${color};"></div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
};

// Component to dynamically re-center map when train is selected
const MapRecenter: React.FC<{ coords: [number, number] }> = ({ coords }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(coords, map.getZoom());
  }, [coords, map]);
  return null;
};

export const RailwayMap: React.FC<RailwayMapProps> = ({
  selectedTrain,
  allTrains,
  onSelectTrain,
}) => {
  const routeCoords = selectedTrain.routeStations.map((s) => s.coordinates);

  return (
    <div className="relative w-full h-[380px] rounded-2xl overflow-hidden border border-slate-700/60 shadow-xl bg-[#070F1C]">
      {/* Map Header Overlay */}
      <div className="absolute top-3 left-3 z-[1000] bg-[#0B1F3A]/90 backdrop-blur-md px-3.5 py-2 rounded-xl border border-slate-700/60 shadow-lg flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-ping"></div>
          <span className="text-xs font-bold text-slate-200">
            {selectedTrain.number} - {selectedTrain.name}
          </span>
        </div>
        <span className="text-[10px] text-slate-400 font-mono">
          {selectedTrain.originCode} → {selectedTrain.destinationCode}
        </span>
      </div>

      {/* Map Legend Overlay */}
      <div className="absolute bottom-3 left-3 z-[1000] bg-[#0B1F3A]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700/60 text-[11px] flex items-center gap-3 text-slate-300">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          <span>On Time</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
          <span>Slight Delay</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
          <span>Heavy Delay</span>
        </div>
      </div>

      {/* Leaflet Map Container */}
      <MapContainer
        center={selectedTrain.coordinates}
        zoom={6}
        scrollWheelZoom={false}
        className="w-full h-full"
        attributionControl={false}
      >
        <MapRecenter coords={selectedTrain.coordinates} />
        
        {/* Dark Mode Tile Layer */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          maxZoom={19}
        />

        {/* Selected Train Polyline */}
        <Polyline
          positions={routeCoords}
          pathOptions={{
            color: '#2563EB',
            weight: 4,
            opacity: 0.8,
            dashArray: '8, 8',
          }}
        />

        {/* Station Markers along the route */}
        {selectedTrain.routeStations.map((st, idx) => (
          <Marker
            key={idx}
            position={st.coordinates}
            icon={createStationIcon(st.status)}
          >
            <Popup>
              <div className="p-1 space-y-1 text-xs">
                <div className="font-bold text-blue-400">{st.stationName} ({st.stationCode})</div>
                <div>Scheduled: {st.scheduledArrival}</div>
                <div className="text-emerald-400 font-semibold">AI ETA: {st.aiPredictedEta}</div>
                {st.delayMinutes > 0 && (
                  <div className="text-amber-400 font-medium">Delay: +{st.delayMinutes} min</div>
                )}
                {st.platform && <div className="text-slate-400">{st.platform}</div>}
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Train Position Markers for all active trains */}
        {allTrains.map((t) => (
          <Marker
            key={t.id}
            position={t.coordinates}
            icon={createTrainIcon(t.status)}
            eventHandlers={{
              click: () => onSelectTrain(t),
            }}
          >
            <Popup>
              <div className="p-1.5 space-y-1 text-xs font-sans">
                <div className="font-bold text-slate-100 flex items-center justify-between gap-2">
                  <span>{t.number} - {t.name}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-600/30 text-blue-300">{t.type}</span>
                </div>
                <div className="text-slate-400">Current: <span className="text-slate-200 font-medium">{t.currentStation}</span></div>
                <div className="text-slate-400">Next: <span className="text-slate-200 font-medium">{t.nextStation}</span> ({t.distanceToNextKm} km)</div>
                <div className="text-slate-400">Speed: <span className="text-blue-400 font-bold">{t.currentSpeed} km/h</span></div>
                <div className="text-emerald-400 font-semibold pt-1 border-t border-slate-700">
                  AI Expected Arrival: {t.expectedArrival} ({t.overallDelayMinutes > 0 ? `+${t.overallDelayMinutes}m delay` : 'On Time'})
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};
