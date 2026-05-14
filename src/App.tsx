import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrendingUp, 
  Bell, 
  History as HistoryIcon, 
  LayoutDashboard, 
  Settings, 
  Globe,
  Menu,
  X,
  Coins
} from 'lucide-react';
import { Toaster, toast } from 'sonner';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';
import History from './components/History';
import { HAUSA_TRANSLATIONS } from './data/mockData';

function App() {
  const [lang, setLang] = useState<'en' | 'ha'>('en');
  const [view, setView] = useState<'landing' | 'dashboard' | 'history'>('landing');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const t = HAUSA_TRANSLATIONS[lang];

  const toggleLang = () => {
    setLang(prev => prev === 'en' ? 'ha' : 'en');
    toast.success(lang === 'en' ? 'An sauya zuwa Hausa' : 'Switched to English');
  };

  const navigate = (newView: 'landing' | 'dashboard' | 'history') => {
    setView(newView);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 font-sans selection:bg-amber-500/30">
      <Toaster position="top-center" richColors />
      
      <Navbar 
        lang={lang} 
        t={t} 
        toggleLang={toggleLang} 
        view={view} 
        navigate={navigate}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />

      <main>
        <AnimatePresence mode="wait">
          {view === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Hero t={t} onStart={() => navigate('dashboard')} />
            </motion.div>
          )}

          {view === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <Dashboard lang={lang} t={t} />
            </motion.div>
          )}

          {view === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <History lang={lang} t={t} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="py-12 px-6 border-t border-slate-800 bg-[#0A0F1E] mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2 text-amber-500 font-bold text-xl mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-600 to-amber-400 flex items-center justify-center text-slate-900">
                <TrendingUp size={20} />
              </div>
              GoldSignal AI
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              {lang === 'en' 
                ? "Providing the most accurate intraday gold signals powered by AI and expert analysis. Trade smarter, not harder."
                : "Muna bayar da ingantattun siginon zinari na yau da kullum ta hanyar amfani da AI da kwararrun masu nazari."}
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-slate-200">Quick Links</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><button onClick={() => navigate('landing')} className="hover:text-amber-500 transition-colors">Home</button></li>
              <li><button onClick={() => navigate('dashboard')} className="hover:text-amber-500 transition-colors">Live Signals</button></li>
              <li><button onClick={() => navigate('history')} className="hover:text-amber-500 transition-colors">Performance</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-slate-200">Legal</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Trading gold involves significant risk. Our signals are for educational purposes only. Past performance does not guarantee future results.
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800/50 text-center text-slate-500 text-xs">
          © {new Date().getFullYear()} GoldSignal AI. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;