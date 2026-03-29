import { motion } from 'motion/react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { categories, settingsData } from '../data/settingsData';
import { useUI } from '../contexts/UIContext';

export default function SettingsCategory() {
  const navigate = useNavigate();
  const { categoryId } = useParams();
  const { showBackButtons } = useUI();
  
  const category = categories.find(c => c.id === categoryId);
  const items = settingsData[categoryId || ''] || [];

  if (!category) return null;

  const Icon = category.icon;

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
        {showBackButtons && (
          <button 
            onClick={() => navigate('/settings')}
            className="absolute top-12 left-12 w-12 h-12 rounded-full bg-[#1c1c1e] flex items-center justify-center hover:bg-white/20 hover:text-white transition-all duration-300"
          >
            <ChevronLeft size={28} />
          </button>
        )}
        <Icon size={120} className="text-white/20 mb-8" />
        <h1 className="text-5xl font-bold tracking-tight text-center px-8">{category.label}</h1>
      </div>

      {/* Right Pane - Items */}
      <div className="w-2/3 h-full overflow-y-auto no-scrollbar py-24 px-24">
        <div className="flex flex-col gap-3">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => navigate(`/settings/${categoryId}/${item.id}`)}
              className="w-full text-left px-8 py-5 text-2xl font-medium transition-all duration-300 flex justify-between items-center rounded-2xl text-white/80 hover:bg-white/10 hover:text-white hover:scale-[1.02] hover:shadow-2xl group"
            >
              <span>{item.label}</span>
              <div className="flex items-center gap-4">
                {item.value && <span className="text-xl text-white/50 group-hover:text-white/80 transition-colors">{item.value}</span>}
                <ChevronRight size={28} className="text-white/30 group-hover:text-white/70 transition-colors" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
