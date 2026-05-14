import React from 'react';
import { motion } from 'framer-motion';
import { Signal } from '../types';
import { TrendingUp, TrendingDown, Clock, Target, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface SignalCardProps {
  signal: Signal;
  t: any;
}

const SignalCard: React.FC<SignalCardProps> = ({ signal, t }) => {
  const isBuy = signal.type === 'BUY';

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 relative overflow-hidden hover:border-amber-500/30 transition-all shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <div className={`px-4 py-2 rounded-xl font-black text-sm flex items-center gap-2 ${isBuy ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'}`}>
            {isBuy ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            {isBuy ? t.buy : t.sell}
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold text-slate-100">{signal.pair}</span>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{signal.timeframe} • {signal.time}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase border ${
            signal.status === 'ACTIVE' ? 'border-amber-500/30 text-amber-500 bg-amber-500/5' : 
            signal.status.includes('TP') ? 'border-emerald-500/30 text-emerald-500 bg-emerald-500/5' : 
            'border-slate-700 text-slate-500 bg-slate-800/50'
          }`}>
            {signal.status}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
        <div className="space-y-1">
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{t.entry}</p>
          <p className="text-xl font-mono font-black text-slate-200">{signal.entry.toFixed(2)}</p>
        </div>
        <div className="space-y-1">
          <p className="text-[10px] text-emerald-500/70 font-bold uppercase tracking-widest">TP 1</p>
          <p className="text-xl font-mono font-black text-emerald-500">{signal.tp1.toFixed(2)}</p>
        </div>
        <div className="space-y-1">
          <p className="text-[10px] text-emerald-500/70 font-bold uppercase tracking-widest">TP 2</p>
          <p className="text-xl font-mono font-black text-emerald-500">{signal.tp2.toFixed(2)}</p>
        </div>
        <div className="space-y-1">
          <p className="text-[10px] text-rose-500/70 font-bold uppercase tracking-widest">{t.stopLoss}</p>
          <p className="text-xl font-mono font-black text-rose-500">{signal.sl.toFixed(2)}</p>
        </div>
      </div>

      <div className="pt-6 border-t border-slate-800/50 flex items-center justify-between text-xs">
        <div className="flex items-center gap-4 text-slate-400">
          <span className="flex items-center gap-1.5"><Target size={14} className="text-amber-500" /> TP 3: <b className="text-slate-200">{signal.tp3.toFixed(2)}</b></span>
          <span className="hidden md:flex items-center gap-1.5"><ShieldAlert size={14} className="text-rose-500" /> Risk: <b className="text-slate-200">1:3</b></span>
        </div>
        <button className="text-amber-500 font-bold hover:underline">View Chart</button>
      </div>
    </motion.div>
  );
};

export default SignalCard;