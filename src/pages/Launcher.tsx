import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { tvApps } from '../data';
import { tvBackgrounds } from '../styles';

export default function Launcher() {
  const navigate = useNavigate();

  const handleLaunch = () => {
    navigate('/home');
  };

  const activeStyle = tvBackgrounds[0];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="absolute inset-0 w-full h-screen bg-black flex flex-col items-center justify-center z-50 text-white selection:bg-white/30 overflow-hidden"
    >
      {/* Background Layer */}
      <div className={`absolute inset-0 w-full h-full ${activeStyle.className}`}>
        <div className="absolute inset-0 bg-noise opacity-[0.15] mix-blend-overlay pointer-events-none" />
      </div>

      {/* Dark Gradient Overlays for Readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/80 to-black pointer-events-none z-0" />
      
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="relative z-10 flex flex-col items-center mb-12"
      >
        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-black mb-6 shadow-[0_0_40px_rgba(255,255,255,0.2)]">
          <Play size={32} fill="currentColor" className="ml-1" />
        </div>
        <h1 className="text-4xl font-bold tracking-tighter mb-2 text-white">
          PREMIUM<span className="font-light opacity-70">TV</span>
        </h1>
        <p className="text-white/50 tracking-widest uppercase text-xs font-medium">Select an App to Launch</p>
      </motion.div>

      <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 px-8 max-w-4xl">
        {tvApps.map((app, index) => (
          <motion.button
            key={app.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 + index * 0.05, duration: 0.5, type: 'spring' }}
            onClick={handleLaunch}
            className={`group relative w-32 h-32 md:w-36 md:h-36 rounded-3xl flex items-center justify-center hover:scale-110 hover:ring-4 ring-white/70 hover:z-10 transition-all duration-300 shadow-2xl ${app.bg}`}
            title={app.name}
          >
            <div className="absolute inset-0 bg-black/0 group-hover:bg-white/10 transition-colors duration-300 rounded-3xl" />
            {app.icon || <span className={app.textClass || 'text-xl font-bold'}>{app.text}</span>}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
