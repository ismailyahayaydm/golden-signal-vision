import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Clock } from 'lucide-react';

interface LivePriceProps {
  t: any;
}

const LivePrice: React.FC<LivePriceProps> = ({ t }) => {
  const [price, setPrice] = useState(2348.45);
  const [prevPrice, setPrevPrice] = useState(2348.45);
  const [change, setChange] = useState(12.40);

  useEffect(() => {
    const interval = setInterval(() => {
      setPrevPrice(price);
      const move = (Math.random() - 0.5) * 0.45;
      setPrice(prev => Number((prev + move).toFixed(2)));
    }, 2000);

    return () => clearInterval(interval);
  }, [price]);

  const isUp = price >= prevPrice;

  return (
    <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl md:col-span-1">
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">XAU/USD Live</p>
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
      </div>
      <div className="flex items-baseline gap-3">
        <span className={`text-2xl font-black font-mono tracking-tight transition-colors duration-500 ${isUp ? 'text-emerald-500' : 'text-rose-500'}`}>
          {price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </span>
        <span className={`text-xs font-bold ${change >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
          {change >= 0 ? '+' : ''}{change.toFixed(2)} (+0.54%)
        </span>
      </div>
    </div>
  );
};

export default LivePrice;