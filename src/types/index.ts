export type LifecycleStage = 'discovery' | 'acceleration' | 'peak' | 'decay';

export interface CoinData {
  id: string;
  name: string;
  symbol: string;
  stage: LifecycleStage;
  bas: number;
  nvi: number;
  sentiment: number;
  risk: 'low' | 'medium' | 'high';
  trending: boolean;
  mentionsGrowth: number;
}

export interface Alert {
  id: string;
  type: 'warning' | 'danger' | 'info';
  message: string;
  timestamp: number;
}

export interface TrendDataPoint {
  time: string;
  mentions: number;
}
