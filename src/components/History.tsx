import React from 'react';
import { motion } from 'framer-motion';
import { MOCK_SIGNALS } from '../data/mockData';
import { CheckCircle2, XCircle, TrendingUp, TrendingDown, Clock } from 'lucide-react';

interface HistoryProps {
  lang: 'en' | 'ha';
  t: any;
}

const History: React.FC<HistoryProps> = ({ lang, t }) => {
  const history = [...MOCK_SIGNALS].reverse();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <h2 className="text-3xl font-bold text-slate-100 mb-2">Signal History</h2>
          <p className="text-slate-400">Transparency is our core value. View our past performance.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-slate-900/50 border border-slate-800 px-6 py-4 rounded-2xl">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Total Pips</p>
            <p className="text-2xl font-black text-amber-500">+12,450</p>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 px-6 py-4 rounded-2xl">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Signals</p>
            <p className="text-2xl font-black text-slate-200">142</p>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/80">
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Date / Time</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Pair</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Type</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Result</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Pips</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {history.map((s, idx) => (
                <tr key={s.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm text-slate-200 font-medium">{s.time}</span>
                      <span className="text-[10px] text-slate-500 font-bold">{s.timeframe}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-100">{s.pair}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs font-bold ${s.type === 'BUY' ? 'text-emerald-500 bg-emerald-500/10' : 'text-rose-500 bg-rose-500/10'}`}>
                      {s.type === 'BUY' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                      {s.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {s.status.includes('TP') ? (
                      <span className="flex items-center gap-2 text-emerald-500 font-bold text-sm">
                        <CheckCircle2 size={16} /> Profit Hit
                      </span>
                    ) : s.status === 'SL' ? (
                      <span className="flex items-center gap-2 text-rose-500 font-bold text-sm">
                        <XCircle size={16} /> Stop Loss
                      </span>
                    ) : (
                      <span className="text-amber-500 font-bold text-sm">Active</span>
                    )}
                  </td>
                  <td className={`px-6 py-4 font-mono font-bold ${s.status === 'SL' ? 'text-rose-500' : 'text-emerald-500'}`}>
                    {s.status === 'SL' ? '-45' : s.status === 'TP1' ? '+65' : s.status === 'TP2' ? '+145' : '+20'}
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-slate-800 border border-slate-700 text-[10px] font-bold text-slate-400 rounded-md">
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-12 p-8 bg-amber-500/5 border border-amber-500/20 rounded-3xl flex flex-col md:flex-row items-center gap-8 justify-between">
        <div className="max-w-xl text-center md:text-left">
          <h3 className="text-xl font-bold text-amber-500 mb-2">Ready to catch the next signal?</h3>
          <p className="text-slate-400">Our systems monitor the market 24/5 to find the most profitable gold opportunities. Don't miss out on the next big move.</p>
        </div>
        <button className="whitespace-nowrap bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-8 py-4 rounded-2xl shadow-lg transition-transform hover:scale-105 active:scale-95">
          Get Instant Access
        </button>
      </div>
    </div>
  );
};

export default History;