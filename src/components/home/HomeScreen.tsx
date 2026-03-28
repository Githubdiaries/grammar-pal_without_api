import React from 'react';
import { motion } from 'motion/react';
import { useStore } from '../../store';
import GrammaChu from '../common/GrammaChu';

interface HomeScreenProps {
  assets: any;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  onSelectLesson: (id: string) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ assets, loading, error, onRetry, onSelectLesson }) => {
  const user = useStore((state) => state.user);

  const lessons = [
    { 
      id: 'nouns', 
      title: 'Nouns', 
      color: '#A7D8F0', 
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          <path d="M12 6v10" className="opacity-40" />
          <motion.path 
            d="M15 4l2-1M18 7l1-1M16 10l2-1" 
            animate={{ y: [-2, 2, -2], x: [-1, 1, -1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
            stroke="#FFCC70"
          />
        </svg>
      )
    },
    { 
      id: 'verbs', 
      title: 'Verbs', 
      color: '#8ED081', 
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <path d="M17.7 7.7A7.1 7.1 0 1 1 5 8c0 .3 0 .6.1.9" />
          <path d="M12 12l3 3" />
          <motion.path 
            d="M2 12h4M2 8h2M2 16h2" 
            animate={{ x: [0, 3, 0], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.path 
            d="M11 19c0 1.7-1.3 3-3 3s-3-1.3-3-3 1.3-3 3-3 3 1.3 3 3z" 
            fill="#8ED081" 
            fillOpacity="0.2"
            animate={{ rotate: [0, 15, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
        </svg>
      )
    },
    { 
      id: 'tenses', 
      title: 'Tenses', 
      color: '#FFCC70', 
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
          <motion.circle 
            cx="12" cy="12" r="12" 
            stroke="#FFCC70" 
            strokeDasharray="4 4"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="opacity-30"
          />
          <motion.path 
            d="M12 2v2M12 20v2M2 12h2M20 12h2" 
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </svg>
      )
    },
    { 
      id: 'articles', 
      title: 'Articles', 
      color: '#F9A8D4', 
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <motion.text 
            x="2" y="14" fontSize="8" fontWeight="bold" fill="currentColor"
            animate={{ y: [14, 12, 14], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3, repeat: Infinity }}
          >A</motion.text>
          <motion.text 
            x="8" y="18" fontSize="6" fontWeight="bold" fill="currentColor"
            animate={{ y: [18, 16, 18], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
          >An</motion.text>
          <motion.text 
            x="14" y="12" fontSize="7" fontWeight="bold" fill="currentColor"
            animate={{ y: [12, 10, 12], opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
          >The</motion.text>
          <circle cx="12" cy="12" r="10" className="opacity-10" fill="currentColor" />
        </svg>
      )
    },
    { 
      id: 'prepositions', 
      title: 'Prepositions', 
      color: '#C084FC', 
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <rect x="8" y="12" width="8" height="8" rx="1" className="opacity-20" fill="currentColor" />
          <motion.path 
            d="M12 4v8m0 0l-3-3m3 3l3-3" 
            animate={{ y: [-2, 2, -2] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle 
            cx="12" cy="16" r="2" 
            fill="currentColor"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </svg>
      )
    },
    { 
      id: 'adjectives', 
      title: 'Adjectives', 
      color: '#FDBA74', 
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
          <motion.path 
            d="M12 2C12 2 19 7 19 12C19 17 12 22 12 22C12 22 5 17 5 12C5 7 12 2 12 2Z" 
            fill="currentColor" 
            fillOpacity="0.1"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
          />
          <motion.path 
            d="M12 8v8M8 12h8" 
            stroke="#FFCC70"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.path 
            d="M12 2L12 22" 
            stroke="currentColor" 
            strokeOpacity="0.1"
          />
        </svg>
      )
    },
  ];

  return (
    <main className="min-h-screen w-full bg-[#fdf6e3] relative overflow-hidden flex flex-col pt-28">
      {/* Onsen Background */}
      {assets.bg ? (
        <div className="absolute inset-0 z-0">
          <img 
            src={assets.bg} 
            alt="Background" 
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-teal-100/40 to-white/80" />
        </div>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-teal-100/30 to-teal-500/10 pointer-events-none" />
      )}
      
      <div className="relative z-20 max-w-7xl mx-auto px-8 py-8 w-full flex-grow flex flex-col">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-5xl font-serif italic mb-2 leading-tight">
              Welcome back, <br />
              <span className="text-teal-800 not-italic font-sans font-extrabold tracking-tighter">{user?.username}</span>
            </h2>
            <p className="text-stone-600 font-medium">Your journey to linguistic mastery continues.</p>
          </motion.div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-amber-50 border border-amber-100 p-4 rounded-2xl flex items-center gap-4 shadow-sm"
            >
              <div className="text-amber-800 text-xs font-bold">
                <p>AI Magic Resting</p>
                <p className="font-normal opacity-70">Classic assets loaded for your journey.</p>
              </div>
              <button 
                onClick={onRetry}
                disabled={loading}
                className="px-4 py-2 bg-amber-600 text-white text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-amber-700 transition-all disabled:opacity-50"
              >
                {loading ? "Waking AI..." : "Try Magic Again"}
              </button>
            </motion.div>
          )}
        </header>

        {/* GrammaChu in Onsen */}
        <div className="flex flex-col items-center mb-20 relative">
          <div className="relative">
            {/* Water Ripples */}
            <motion.div 
              animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.1, 0.4] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -inset-12 bg-teal-300/40 rounded-full blur-2xl"
            />
            <div className="relative z-10">
              <GrammaChu 
                reaction={loading ? 'thinking' : error ? 'confused' : 'happy'} 
                message={loading ? "Generating your world..." : error ? "Oops! The spirits are tired. Retry?" : "The water is perfect! Click a badge below to start your learning journey!"} 
              />
              {/* Towel on head */}
              <motion.div 
                className="absolute -top-1 left-1/2 -translate-x-1/2 w-10 h-3 bg-white rounded-full shadow-sm border border-stone-100"
                animate={{ y: [0, -1, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </div>
        </div>

        {/* Badge Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 max-w-5xl mx-auto mt-12 pb-24">
          {lessons.map((lesson, idx) => {
            return (
              <motion.div
                key={lesson.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col items-center"
              >
                <button
                  onClick={() => onSelectLesson(lesson.id)}
                  className="relative group cursor-pointer"
                >
                  {/* Ghibli Style Card */}
                  <motion.div 
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="relative w-40 h-52 bg-[#FFF6E5] rounded-[2rem] shadow-[0_10px_30px_-10px_rgba(200,155,109,0.3)] border-b-4 border-[#C89B6D]/30 overflow-hidden flex flex-col items-center justify-center p-6 transition-all duration-500"
                  >
                    {/* Subtle Wood Texture Overlay */}
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]" />
                    
                    {/* Soft Glow Background */}
                    <div 
                      className="absolute inset-0 opacity-10 transition-opacity duration-500 group-hover:opacity-20"
                      style={{ background: `radial-gradient(circle at center, ${lesson.color}, transparent)` }}
                    />

                    {/* Ripple Effect on Hover */}
                    <motion.div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-10 pointer-events-none"
                      animate={{ 
                        scale: [1, 1.2, 1],
                        opacity: [0, 0.1, 0]
                      }}
                      transition={{ duration: 4, repeat: Infinity }}
                      style={{ border: `2px solid ${lesson.color}`, borderRadius: '2rem' }}
                    />

                    {/* Icon Container */}
                    <div 
                      className="relative z-10 mb-6 p-4 rounded-full transition-transform duration-500 group-hover:scale-110"
                      style={{ color: '#202124', backgroundColor: `${lesson.color}20` }}
                    >
                      {lesson.icon}
                    </div>

                    {/* Title */}
                    <span className="relative z-10 text-[#202124] font-serif text-xl italic tracking-tight opacity-90">
                      {lesson.title}
                    </span>

                    {/* Floating Petal Overlay (Subtle) */}
                    <motion.div 
                      className="absolute top-2 right-2 w-4 h-4 opacity-20"
                      animate={{ 
                        y: [0, 10, 0], 
                        x: [0, -5, 0], 
                        rotate: [0, 45, 0] 
                      }}
                      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <svg viewBox="0 0 24 24" fill="#FFCC70">
                        <path d="M12,2C12,2 15,6 15,10C15,14 12,18 12,18C12,18 9,14 9,10C9,6 12,2 12,2Z" />
                      </svg>
                    </motion.div>
                  </motion.div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Soft Golden Light Overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-amber-200/5 via-transparent to-transparent pointer-events-none" />
    </main>
  );
};

export default HomeScreen;
