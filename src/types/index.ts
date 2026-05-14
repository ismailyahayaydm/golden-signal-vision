export interface Signal {
  id: string;
  type: 'BUY' | 'SELL';
  pair: 'XAU/USD';
  entry: number;
  tp1: number;
  tp2: number;
  tp3: number;
  sl: number;
  status: 'ACTIVE' | 'TP1' | 'TP2' | 'TP3' | 'SL' | 'CLOSED';
  time: string;
  timeframe: 'M15' | 'H1' | 'H4';
}

export interface PriceUpdate {
  price: number;
  change: number;
  changePercent: number;
}