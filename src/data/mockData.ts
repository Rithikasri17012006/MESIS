import { CoinData, Alert, TrendDataPoint } from '../types';

export const mockCoins: CoinData[] = [
  {
    id: '1',
    name: 'DogeMoon',
    symbol: 'DGMN',
    stage: 'acceleration',
    bas: 23,
    nvi: 87,
    sentiment: 78,
    risk: 'low',
    trending: true,
    mentionsGrowth: 234
  },
  {
    id: '2',
    name: 'PepeRocket',
    symbol: 'PEPROCK',
    stage: 'peak',
    bas: 68,
    nvi: 92,
    sentiment: 85,
    risk: 'high',
    trending: true,
    mentionsGrowth: 445
  },
  {
    id: '3',
    name: 'ShibaElite',
    symbol: 'SHIBE',
    stage: 'discovery',
    bas: 15,
    nvi: 34,
    sentiment: 65,
    risk: 'low',
    trending: false,
    mentionsGrowth: 89
  },
  {
    id: '4',
    name: 'FlokiMax',
    symbol: 'FLKMAX',
    stage: 'decay',
    bas: 82,
    nvi: 12,
    sentiment: 34,
    risk: 'high',
    trending: false,
    mentionsGrowth: -67
  }
];

export const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'danger',
    message: '🚨 High-risk hype spike detected in PEPROCK',
    timestamp: Date.now() - 120000
  },
  {
    id: '2',
    type: 'warning',
    message: '⚠ Suspicious coordinated activity in FLKMAX',
    timestamp: Date.now() - 300000
  },
  {
    id: '3',
    type: 'info',
    message: '💡 Early-stage growth opportunity in SHIBE',
    timestamp: Date.now() - 600000
  }
];

export const mockTrendData: TrendDataPoint[] = [
  { time: '00:00', mentions: 1200 },
  { time: '04:00', mentions: 1800 },
  { time: '08:00', mentions: 2400 },
  { time: '12:00', mentions: 4200 },
  { time: '16:00', mentions: 6800 },
  { time: '20:00', mentions: 5400 },
  { time: '24:00', mentions: 7200 }
];
