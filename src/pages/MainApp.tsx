import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Play, Info, Plus, Star, ChevronRight, Settings, Search, Home, Tv, Film, Youtube } from 'lucide-react';
import { tvBackgrounds } from '../styles';
import { tvApps } from '../data';

export default function MainApp() {
  const navigate = useNavigate();
  const [activeStyleIndex, setActiveStyleIndex] = useState(0);
  const [isSelectorVisible, setIsSelectorVisible] = useState(true);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const activeStyle = tvBackgrounds[activeStyleIndex];

  // Auto-hide selector after inactivity to simulate TV experience
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const resetTimeout = () => {
      setIsSelectorVisible(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setIsSelectorVisible(false), 5000);
    };

    window.addEventListener('mousemove', resetTimeout);
    window.addEventListener('keydown', resetTimeout);
    resetTimeout();

    return () => {
      window.removeEventListener('mousemove', resetTimeout);
      window.removeEventListener('keydown', resetTimeout);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, delay: 0.2 }}
      className="relative w-full h-screen overflow-hidden bg-black text-white font-sans selection:bg-white/30"
    >
      {/* Background Layer */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStyle.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className={`absolute inset-0 w-full h-full ${activeStyle.className}`}
        >
          {/* Global subtle noise for premium texture on all backgrounds */}
          <div className="absolute inset-0 bg-noise opacity-[0.15] mix-blend-overlay pointer-events-none" />
        </motion.div>
      </AnimatePresence>

      {/* Dark Gradient Overlays for Text Readability on Bright Backgrounds */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent pointer-events-none z-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40 pointer-events-none z-0" />

      {/* TV App UI Overlay */}
      <div className="relative z-10 w-full h-full flex flex-col pt-12 px-16 pb-8">
        
        {/* Top Navigation */}
        <header className="flex items-center justify-between w-full mb-16">
          <div className="flex items-center gap-8">
            <div className="text-2xl font-bold tracking-tighter flex items-center gap-2">
              <div className="w-8 h-8 bg-white rounded-md flex items-center justify-center text-black">
                <Play size={18} fill="currentColor" />
              </div>
              PREMIUM<span className="font-light opacity-70">TV</span>
            </div>
            <nav className="hidden md:flex items-center gap-6 ml-8 text-sm font-medium text-white/60">
              <button onClick={() => navigate('/home')} className="text-white flex items-center gap-2"><Home size={16} /> Home</button>
              <button onClick={() => navigate('/movies')} className="hover:text-white transition-colors flex items-center gap-2"><Film size={16} /> Movies</button>
              <button onClick={() => navigate('/series')} className="hover:text-white transition-colors flex items-center gap-2"><Tv size={16} /> Series</button>
              <button onClick={() => navigate('/youtube')} className="hover:text-white transition-colors flex items-center gap-2"><Youtube size={16} /> YouTube</button>
              <button onClick={() => navigate('/not-connected?service=Originals')} className="hover:text-white transition-colors flex items-center gap-2"><Star size={16} /> Originals</button>
              <button onClick={() => navigate('/not-connected?service=Sports')} className="hover:text-white transition-colors flex items-center gap-2">Sports</button>
              <button onClick={() => navigate('/not-connected?service=Kids')} className="hover:text-white transition-colors flex items-center gap-2">Kids</button>
            </nav>
          </div>
          <div className="flex items-center gap-6 text-white/80">
            <Search size={20} className="cursor-pointer hover:text-white transition-colors" onClick={() => navigate('/search')} />
            <Settings size={20} className="cursor-pointer hover:text-white transition-colors" onClick={() => navigate('/settings')} />
            <div className="text-sm font-medium tracking-wider">{currentTime}</div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gray-600 to-gray-400 border border-white/20 overflow-hidden">
              <img src="https://picsum.photos/seed/avatar/100/100" alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>
        </header>

        {/* Hero Content */}
        <main className="flex-1 flex flex-col justify-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-xs font-semibold tracking-widest uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              New Release
            </div>
            
            <h1 className="text-7xl font-bold tracking-tighter mb-4 text-shadow-lg leading-tight">
              ECHOES OF <br />ETERNITY
            </h1>
            
            <div className="flex items-center gap-4 text-sm font-medium text-white/70 mb-6 text-shadow-sm">
              <span className="text-green-400 font-bold">98% Match</span>
              <span>2026</span>
              <span className="px-1.5 py-0.5 border border-white/30 rounded text-xs">TV-MA</span>
              <span>3 Seasons</span>
              <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-sm bg-white text-black flex items-center justify-center text-[8px] font-bold">4K</div> Ultra HD</span>
            </div>
            
            <p className="text-lg text-white/80 mb-6 max-w-2xl leading-relaxed text-shadow-md">
              In a world where memories can be extracted and traded, a rogue archivist discovers a conspiracy that threatens the very fabric of human consciousness.
            </p>
            
            <div className="flex items-center gap-4">
              <button onClick={() => navigate('/player')} className="flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-200 hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                <Play size={24} fill="currentColor" />
                Play Now
              </button>
              <button className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/20 hover:scale-105 transition-all duration-300">
                <Info size={24} />
                More Info
              </button>
              <button className="w-14 h-14 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 hover:scale-105 transition-all duration-300">
                <Plus size={24} />
              </button>
            </div>
          </motion.div>
        </main>

        {/* Bottom Rows: Apps & Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-auto pt-6 flex flex-col gap-6"
        >
          
          {/* App Launcher Row */}
          <div>
            <h3 className="text-lg font-semibold text-shadow-sm mb-3">Your Apps</h3>
            <div className="flex gap-4 overflow-visible px-1 py-1">
              {tvApps.map(app => (
                <button 
                  key={app.id} 
                  className={`relative w-20 h-20 flex-shrink-0 rounded-2xl flex items-center justify-center hover:scale-110 hover:ring-4 ring-white/70 hover:z-10 transition-all duration-300 shadow-lg ${app.bg}`}
                  title={app.name}
                >
                  {app.icon || <span className={app.textClass || 'text-xl font-bold'}>{app.text}</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Content Row (Faded at bottom) */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-shadow-sm">Trending Now</h3>
              <div className="flex items-center gap-1 text-sm font-medium text-white/50 hover:text-white cursor-pointer transition-colors">
                View All <ChevronRight size={16} />
              </div>
            </div>
            <div className="flex gap-4 overflow-hidden pb-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="relative min-w-[240px] aspect-video rounded-xl overflow-hidden group cursor-pointer border border-white/10 shadow-lg">
                <img 
                  src={`https://picsum.photos/seed/show${i}/480/270?blur=1`} 
                  alt={`Show ${i}`} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-3 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="text-sm font-bold truncate">Show Title {i}</div>
                  <div className="text-xs text-white/70">Series • Sci-Fi</div>
                </div>
              </div>
            ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Style Selector Panel (Bottom Floating) */}
      <AnimatePresence>
        {isSelectorVisible && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-5xl bg-black/60 backdrop-blur-2xl border border-white/10 rounded-2xl p-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            onMouseEnter={() => setIsSelectorVisible(true)}
          >
            <div className="flex items-center justify-between mb-3 px-2">
              <div className="flex items-center gap-3">
                <h2 className="text-sm font-bold uppercase tracking-widest text-white/90">Background Style</h2>
                <span className="px-2 py-0.5 rounded-full bg-white/10 text-xs font-mono text-white/70">
                  {activeStyleIndex + 1} / {tvBackgrounds.length}
                </span>
              </div>
              <div className="text-xs text-white/50 font-medium">
                {activeStyle.name} — {activeStyle.description}
              </div>
            </div>
            
            <div className="flex gap-2 overflow-x-auto pb-2 pt-1 px-2 no-scrollbar snap-x">
              {tvBackgrounds.map((style, index) => (
                <button
                  key={style.id}
                  onClick={() => setActiveStyleIndex(index)}
                  className={`relative flex-shrink-0 w-24 h-16 rounded-lg overflow-hidden snap-center transition-all duration-300 ${
                    activeStyleIndex === index 
                      ? 'ring-2 ring-white ring-offset-2 ring-offset-black scale-105 opacity-100' 
                      : 'opacity-50 hover:opacity-80 hover:scale-105 border border-white/10'
                  }`}
                  title={style.name}
                >
                  <div className={`absolute inset-0 w-full h-full ${style.className}`}>
                  </div>
                  <div className="absolute inset-0 flex items-end p-1.5 bg-gradient-to-t from-black/80 to-transparent">
                    <span className="text-[9px] font-bold leading-tight text-left truncate w-full">
                      {style.name}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
