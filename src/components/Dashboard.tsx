import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Signal, PriceUpdate } from '../types';
import { MOCK_SIGNALS } from '../data/mockData';
import SignalCard from './SignalCard';
import LivePrice from './LivePrice';
import { TrendingUp, Activity, PieChart, Users } from 'lucide-react';

interface DashboardProps {
  lang: 'en' | 'ha';
  t: any;
}

const Dashboard: React.FC<DashboardProps> = ({ lang, t }) => {
  const [signals, setSignals] = useState<Signal[]>(MOCK_SIGNALS.filter(s => s.status === 'ACTIVE' || s.status.includes('TP')));
  const [marketStatus, setMarketStatus] = useState<'BULLISH' | 'BEARISH' | 'NEUTRAL'>('BULLISH');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <LivePrice t={t} />
        
        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
            <Activity size={24} />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Sentiment</p>
            <p className="text-lg font-bold text-emerald-500 uppercase">Strong Bullish</p>
          </div>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500">
            <PieChart size={24} />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Weekly Win Rate</p>
            <p className="text-lg font-bold text-slate-100">88.4%</p>
          </div>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-500">
            <Users size={24} />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Active Traders</p>
            <p className="text-lg font-bold text-slate-100">12,402</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Signals Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
              <TrendingUp className="text-amber-500" />
              {t.signals}
            </h2>
            <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-bold">
              {signals.length} ACTIVE NOW
            </span>
          </div>

          <div className="space-y-4">
            {signals.map((signal) => (
              <SignalCard key={signal.id} signal={signal} t={t} />
            ))}
          </div>
        </div>

        {/* Side Info Column */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-amber-500 to-amber-700 p-8 rounded-3xl text-slate-900 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-20 transform group-hover:scale-110 transition-transform">
              <TrendingUp size={80} />
            </div>
            <h3 className="text-2xl font-black mb-2">PRO SIGNALS</h3>
            <p className="text-slate-900/80 text-sm mb-6 font-medium leading-relaxed">
              Get access to expert institutional signals and M5 scalping setups.
            </p>
            <button className="w-full bg-slate-900 text-amber-500 font-bold py-3 rounded-xl hover:bg-slate-800 transition-colors shadow-lg">
              Upgrade Now
            </button>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl">
            <h3 className="font-bold mb-4 text-slate-200">Market Analysis</h3>
            <div className="space-y-4">
              <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
                <p className="text-xs text-amber-500 font-bold mb-1 uppercase">Gold Trend</p>
                <p className="text-sm text-slate-300">Price is testing resistance at $2360. Expect a breakout if candle closes above.</p>
              </div>
              <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
                <p className="text-xs text-amber-500 font-bold mb-1 uppercase">Economic Impact</p>
                <p className="text-sm text-slate-300">CPI data release in 2 hours might cause high volatility.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;