export type TrainStatus = 'On Time' | 'Slight Delay' | 'Moderate Delay' | 'Heavy Delay';

export interface StationSchedule {
  stationCode: string;
  stationName: string;
  scheduledArrival: string;
  aiPredictedEta: string;
  delayMinutes: number;
  confidencePercent: number;
  status: 'passed' | 'current' | 'upcoming';
  platform?: string;
  coordinates: [number, number]; // [lat, lng]
  weatherCondition?: string;
}

export interface Train {
  id: string;
  number: string;
  name: string;
  type: 'Vande Bharat' | 'Rajdhani' | 'Shatabdi' | 'Express' | 'Duronto' | 'Superfast';
  origin: string;
  originCode: string;
  destination: string;
  destinationCode: string;
  status: TrainStatus;
  currentStation: string;
  currentStationCode: string;
  nextStation: string;
  nextStationCode: string;
  distanceToNextKm: number;
  currentSpeed: number; // km/h
  avgSpeed: number; // km/h
  distanceRemainingKm: number;
  etaNextStation: string;
  expectedArrival: string;
  overallDelayMinutes: number;
  confidencePercent: number;
  coordinates: [number, number]; // [lat, lng]
  routeStations: StationSchedule[];
  driverName: string;
  zone: string;
}

export interface Alert {
  id: string;
  title: string;
  description: string;
  severity: 'High' | 'Medium' | 'Low';
  location: string;
  timestamp: string;
  iconType: 'rain' | 'signal' | 'maintenance' | 'emergency' | 'speed';
  affectedTrainsCount: number;
  acknowledged: boolean;
}

export interface AiFeatureImpact {
  factor: string;
  minutes: number;
  description: string;
  type: 'delay' | 'recovery';
}

export interface Station {
  code: string;
  name: string;
  zone: string;
  state: string;
  platforms: number;
  tracksCount: number;
  congestionIndex: number; // 0 - 100
  incomingCount: number;
  coordinates: [number, number];
}

export interface WeatherInfo {
  condition: string;
  tempC: number;
  rainfallMm: number;
  windSpeedKmh: number;
  visibilityKm: number;
  affectedRegions: number;
  severity: 'Clear' | 'Moderate' | 'Severe';
}

export interface KpiSummary {
  activeTrains: number;
  activeTrainsDelta: string;
  onTimePerformance: number; // %
  onTimeDelta: string;
  averageDelayMinutes: number;
  averageDelayDelta: string;
  etaAccuracyPercent: number;
  etaAccuracyDelta: string;
  predictionsToday: number;
  predictionsTodayDelta: string;
  aiStatus: 'Operational' | 'Degraded' | 'Training';
}

export interface DelayDistributionItem {
  name: string;
  value: number;
  count: number;
  color: string;
}

export interface DelayTrendItem {
  date: string;
  delayMinutes: number;
  accuracy: number;
}

export interface DelayContributorItem {
  name: string;
  percentage: number;
  count: number;
  color: string;
}
