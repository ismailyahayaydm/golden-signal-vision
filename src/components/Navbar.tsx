import React from 'react';
import { Menu, X, Globe, TrendingUp, LayoutDashboard, History as HistoryIcon } from 'lucide-react';
import { Button } from './ui/button';

interface NavbarProps {
  lang: 'en' | 'ha';
  t: any;
  toggleLang: () => void;
  view: string;
  navigate: (view: any) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (val: boolean) => void;
}

const Navbar: React.FC<NavbarProps> = ({ lang, t, toggleLang, view, navigate, isMenuOpen, setIsMenuOpen }) => {
  return (
    <nav className="sticky top-0 z-50 bg-[#0F172A]/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('landing')}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-400 flex items-center justify-center text-slate-900 shadow-[0_0_15px_rgba(245,158,11,0.3)]">
              <TrendingUp size={22} strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-amber-500">
              GoldSignal AI
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <button 
              onClick={() => navigate('dashboard')}
              className={`text-sm font-medium transition-colors hover:text-amber-400 flex items-center gap-2 ${view === 'dashboard' ? 'text-amber-500' : 'text-slate-400'}`}
            >
              <LayoutDashboard size={18} />
              {t.dashboard}
            </button>
            <button 
              onClick={() => navigate('history')}
              className={`text-sm font-medium transition-colors hover:text-amber-400 flex items-center gap-2 ${view === 'history' ? 'text-amber-500' : 'text-slate-400'}`}
            >
              <HistoryIcon size={18} />
              {t.history}
            </button>
            <div className="h-4 w-[1px] bg-slate-700 mx-2" />
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={toggleLang}
              className="text-slate-400 hover:text-amber-400 hover:bg-amber-500/10 gap-2"
            >
              <Globe size={18} />
              {t.hausatoggle}
            </Button>
            <Button 
              size="sm" 
              onClick={() => navigate('dashboard')}
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold"
            >
              Join Pro
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={toggleLang} className="text-slate-400">
              <Globe size={20} />
            </Button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-400 p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#131C31] border-b border-slate-800 px-4 py-6 space-y-4 shadow-xl">
          <button 
            onClick={() => navigate('dashboard')}
            className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-slate-800 text-slate-300"
          >
            <LayoutDashboard size={20} />
            <span className="font-medium">{t.dashboard}</span>
          </button>
          <button 
            onClick={() => navigate('history')}
            className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-slate-800 text-slate-300"
          >
            <HistoryIcon size={20} />
            <span className="font-medium">{t.history}</span>
          </button>
          <Button 
            className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold py-6"
            onClick={() => navigate('dashboard')}
          >
            Join Pro Signals
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;