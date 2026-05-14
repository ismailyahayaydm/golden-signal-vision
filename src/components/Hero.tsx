import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

interface HeroProps {
  t: any;
  onStart: () => void;
}

const Hero: React.FC<HeroProps> = ({ t, onStart }) => {
  return (
    <div className="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-32">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-amber-500/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-amber-600/5 blur-[100px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-bold uppercase tracking-wider mb-6">
            <Zap size={14} className="fill-amber-500" />
            92% Signal Accuracy
          </span>
          <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight mb-6">
            <span className="text-slate-100">Master the Gold Market with </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600">
              Precision Signals
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-10 leading-relaxed">
            {t.tagline}. Join 10,000+ traders getting real-time XAU/USD intraday setups directly to their dashboard.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              onClick={onStart}
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold text-lg px-8 py-7 rounded-2xl shadow-[0_0_30px_rgba(245,158,11,0.3)] transition-all hover:scale-105 active:scale-95 group"
            >
              {t.getStarted}
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-slate-700 text-slate-300 hover:bg-slate-800 px-8 py-7 rounded-2xl text-lg"
            >
              View Performance
            </Button>
          </div>
        </motion.div>

        {/* Hero Image / UI Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-20 relative"
        >
          <div className="relative rounded-3xl border border-slate-700/50 bg-slate-900/50 p-2 overflow-hidden shadow-2xl">
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/1a36010e-5e16-462d-9ba4-a9648f0f1bf4/hero-gold-bars-f41b2c9c-1778766808319.webp" 
              alt="Gold Trading" 
              className="w-full h-auto rounded-2xl opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent" />
            
            {/* Floating Signal Card Preview */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[90%] md:w-auto bg-slate-900/90 backdrop-blur-xl border border-amber-500/30 p-6 rounded-2xl shadow-2xl flex items-center gap-6">
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 uppercase font-bold tracking-widest mb-1">Current Setup</span>
                <span className="text-xl font-black text-amber-500">XAU/USD BUY</span>
              </div>
              <div className="h-10 w-[1px] bg-slate-700" />
              <div className="flex flex-col">
                <span className="text-xs text-slate-400">Entry</span>
                <span className="text-lg font-mono font-bold text-slate-100">2345.50</span>
              </div>
              <div className="hidden md:flex flex-col">
                <span className="text-xs text-slate-400">Target</span>
                <span className="text-lg font-mono font-bold text-emerald-500">2365.00</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32">
          {[
            { icon: <Zap className="text-amber-500" />, title: "Instant Alerts", desc: "Get notified the second a new setup is identified by our algorithms." },
            { icon: <ShieldCheck className="text-amber-500" />, title: "Verified Logic", desc: "Every signal is backed by multi-timeframe technical analysis." },
            { icon: <TrendingUp className="text-amber-500" />, title: "Intraday Focus", desc: "Optimized for day traders looking for quick, high-probability moves." }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl hover:border-amber-500/30 transition-colors text-left"
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-100">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;