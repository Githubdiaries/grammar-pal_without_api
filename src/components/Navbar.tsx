import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { GraduationCap, LogOut, Leaf, ChevronLeft } from 'lucide-react';
import { useStore } from '../store';

interface NavbarProps {
  onBack?: () => void;
  showBack?: boolean;
  onHelp?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onBack, showBack, onHelp }) => {
  const { user, logout } = useStore();

  if (!user?.isLoggedIn) return null;

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] bg-white/80 backdrop-blur-md border-b border-stone-100">
      <div className="px-8 py-4 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-4 sm:gap-8">
          {showBack && onBack && (
            <motion.button 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={onBack}
              className="p-2.5 rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200 transition-all shadow-sm active:scale-95"
              title="Back"
            >
              <ChevronLeft size={20} />
            </motion.button>
          )}
          
          <Link 
            to="/dashboard"
            className="flex items-center gap-3 cursor-pointer group transition-all duration-200 active:scale-95"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-ink rounded-xl flex items-center justify-center shadow-lg shadow-stone-200 group-hover:scale-105 transition-transform duration-200">
              <GraduationCap size={18} className="text-white" />
            </div>
            <span className="font-serif text-xl sm:text-2xl italic tracking-tight text-teal-900 group-hover:opacity-90 transition-opacity duration-200">GrammarPal</span>
          </Link>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-0.5">{user?.class}</p>
            <p className="font-serif text-lg italic text-teal-900 leading-none">{user?.username}</p>
          </div>

          <button 
            onClick={onHelp}
            className="flex flex-col items-center gap-1 group active:scale-95"
          >
            <div className="p-2.5 bg-[#A7D8F0] text-white rounded-full shadow-md hover:shadow-[#A7D8F0]/40 transition-all">
              <Leaf size={20} className="fill-current" />
            </div>
            <span className="text-[9px] font-black text-teal-800 uppercase tracking-widest opacity-70 group-hover:opacity-100 transition-opacity">
              Need Help?
            </span>
          </button>

          <button 
            onClick={logout}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-stone-100 transition-colors text-muted hover:text-rose-500"
            title="Logout"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
// ← REFACTORED 2026
