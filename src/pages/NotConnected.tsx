import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Play, Search, Settings, Home, Film, Tv, Star, Youtube as YoutubeIcon, Link2Off, ArrowLeft, Plug } from 'lucide-react';
import { useUI } from '../contexts/UIContext';

export default function NotConnected() {
  const navigate = useNavigate();
  const location = useLocation();
  const { showBackButtons } = useUI();
  const [currentTime, setCurrentTime] = useState('');
  
  // Get the service name from the URL query params, default to "This service"
  const searchParams = new URLSearchParams(location.search);
  const serviceName = searchParams.get('service') || 'This service';

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative w-full h-screen bg-black text-white font-sans overflow-hidden flex flex-col"
    >
      {/* Top Navigation */}
      <header className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between w-full px-16 pt-12 pb-8 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-8">
          <div 
            className="text-2xl font-bold tracking-tighter flex items-center gap-2 cursor-pointer"
            onClick={() => navigate('/home')}
          >
            <div className="w-8 h-8 bg-white rounded-md flex items-center justify-center text-black">
              <Play size={18} fill="currentColor" />
            </div>
            PREMIUM<span className="font-light opacity-70">TV</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 ml-8 text-sm font-medium text-white/60">
            <button onClick={() => navigate('/home')} className="hover:text-white transition-colors flex items-center gap-2"><Home size={16} /> Home</button>
            <button onClick={() => navigate('/movies')} className="hover:text-white transition-colors flex items-center gap-2"><Film size={16} /> Movies</button>
            <button onClick={() => navigate('/series')} className="hover:text-white transition-colors flex items-center gap-2"><Tv size={16} /> Series</button>
            <button onClick={() => navigate('/youtube')} className="hover:text-white transition-colors flex items-center gap-2"><YoutubeIcon size={16} /> YouTube</button>
            <button className="hover:text-white transition-colors flex items-center gap-2"><Star size={16} /> Originals</button>
          </nav>
        </div>
        <div className="flex items-center gap-6 text-white/80">
          <Search size={20} className="cursor-pointer hover:text-white transition-colors" onClick={() => navigate('/search')} />
          <Settings size={20} className="cursor-pointer hover:text-white transition-colors" onClick={() => navigate('/settings')} />
          <div className="text-sm font-medium tracking-wider">{currentTime}</div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gray-600 to-gray-400 border border-white/20 overflow-hidden">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" className="w-full h-full object-cover" />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center z-10 relative px-16">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />
        
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-col items-center text-center max-w-2xl"
        >
          <div className="w-32 h-32 rounded-full bg-[#1c1c1e] border border-white/10 flex items-center justify-center mb-8 shadow-2xl relative">
            <Link2Off size={48} className="text-white/50" />
            <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-red-500 rounded-full flex items-center justify-center border-4 border-black">
              <div className="w-2 h-2 bg-white rounded-full" />
            </div>
          </div>
          
          <h1 className="text-5xl font-bold tracking-tight mb-6">
            {serviceName} is not connected
          </h1>
          
          <p className="text-xl text-white/60 mb-12 leading-relaxed">
            You need to link your account or install the required application to access this content. Connect now to unlock thousands of hours of entertainment.
          </p>
          
          <div className="flex items-center gap-6">
            <button 
              onClick={() => navigate('/settings')}
              className="px-8 py-4 bg-white text-black rounded-full font-bold text-lg flex items-center gap-3 hover:scale-105 transition-transform shadow-[0_0_30px_rgba(255,255,255,0.2)]"
            >
              <Plug size={24} /> Connect Account
            </button>
            {showBackButtons && (
              <button 
                onClick={() => navigate(-1)}
                className="px-8 py-4 bg-[#1c1c1e] text-white rounded-full font-bold text-lg flex items-center gap-3 hover:bg-white/20 transition-colors border border-white/10"
              >
                <ArrowLeft size={24} /> Go Back
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
