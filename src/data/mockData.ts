import { Signal } from '../types';

export const MOCK_SIGNALS: Signal[] = [
  {
    id: '1',
    type: 'BUY',
    pair: 'XAU/USD',
    entry: 2345.50,
    tp1: 2352.00,
    tp2: 2360.00,
    tp3: 2375.00,
    sl: 2335.00,
    status: 'ACTIVE',
    time: '10:30 AM',
    timeframe: 'M15'
  },
  {
    id: '2',
    type: 'SELL',
    pair: 'XAU/USD',
    entry: 2360.20,
    tp1: 2350.00,
    tp2: 2342.00,
    tp3: 2330.00,
    sl: 2372.00,
    status: 'TP2',
    time: '08:15 AM',
    timeframe: 'H1'
  },
  {
    id: '3',
    type: 'BUY',
    pair: 'XAU/USD',
    entry: 2315.00,
    tp1: 2325.00,
    tp2: 2335.00,
    tp3: 2350.00,
    sl: 2305.00,
    status: 'SL',
    time: 'Yesterday',
    timeframe: 'H4'
  }
];

export const HAUSA_TRANSLATIONS = {
  en: {
    title: "GoldSignal AI",
    tagline: "Accurate Intraday Gold Signals",
    getStarted: "Get Started",
    dashboard: "Dashboard",
    history: "History",
    signals: "Signals",
    livePrice: "Live Price",
    buy: "BUY",
    sell: "SELL",
    entry: "Entry",
    takeProfit: "Take Profit",
    stopLoss: "Stop Loss",
    status: "Status",
    active: "Active",
    closed: "Closed",
    accuracy: "Accuracy",
    hausatoggle: "Hausa"
  },
  ha: {
    title: "GoldSignal AI",
    tagline: "Ingantattun Siginon Zinari Na Yau Da Kullum",
    getStarted: "Fara Amfani",
    dashboard: "Shafin Farko",
    history: "Tarihi",
    signals: "Siginoni",
    livePrice: "Farashin Yanzu",
    buy: "SAYA",
    sell: "SAYAR",
    entry: "Farashin Shiga",
    takeProfit: "Riba (TP)",
    stopLoss: "Dakatar da Rashi (SL)",
    status: "Yanayi",
    active: "Yana Nan",
    closed: "An Rufe",
    accuracy: "Inganci",
    hausatoggle: "English"
  }
};