import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Settings as SettingsIcon, ChevronLeft } from 'lucide-react';
import { categories } from '../data/settingsData';

export default function Settings() {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4 }}
      className="absolute inset-0 w-full h-screen bg-transparent text-white flex font-sans overflow-hidden z-50"
    >
      {/* Left Pane - Title/Icon */}
      <div className="w-1/3 h-full flex flex-col items-center justify-center border-r border-white/10 relative">
        <button 
          onClick={() => navigate('/home')}
          className="absolute top-12 left-12 w-12 h-12 rounded-full bg-[#1c1c1e] flex items-center justify-center hover:bg-white/20 hover:text-white transition-all duration-300"
        >
          <ChevronLeft size={28} />
        </button>
        <SettingsIcon size={120} className="text-white/20 mb-8" />
        <h1 className="text-5xl font-bold tracking-tight">Settings</h1>
      </div>

      {/* Right Pane - Categories */}
      <div className="w-2/3 h-full overflow-y-auto no-scrollbar py-24 px-24">
        <div className="flex flex-col gap-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigate(`/settings/${cat.id}`)}
              className="w-full text-left px-8 py-5 text-2xl font-medium transition-all duration-300 flex justify-between items-center rounded-2xl text-white/80 hover:bg-white/10 hover:text-white hover:scale-[1.02] hover:shadow-2xl group"
            >
              <div className="flex items-center gap-6">
                <cat.icon size={32} className="text-white/50 group-hover:text-white/90 transition-colors" />
                {cat.label}
              </div>
              <ChevronRight size={28} className="text-white/30 group-hover:text-white/70 transition-colors" />
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
