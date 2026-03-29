import { motion } from 'motion/react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Check } from 'lucide-react';
import { categories, settingsData } from '../data/settingsData';
import { useUI } from '../contexts/UIContext';

export default function SettingsDetail() {
  const navigate = useNavigate();
  const { categoryId, settingId } = useParams();
  const { showBackButtons } = useUI();
  
  const category = categories.find(c => c.id === categoryId);
  const item = settingsData[categoryId || '']?.find(i => i.id === settingId);

  if (!category || !item) return null;

  // Mock options for demonstration
  const options = [
    { id: 'opt1', label: item.value || 'On' },
    { id: 'opt2', label: item.value === 'On' ? 'Off' : 'Alternative Option' },
  ];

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
            onClick={() => navigate(`/settings/${categoryId}`)}
            className="absolute top-12 left-12 w-12 h-12 rounded-full bg-[#1c1c1e] flex items-center justify-center hover:bg-white/20 hover:text-white transition-all duration-300"
          >
            <ChevronLeft size={28} />
          </button>
        )}
        <h1 className="text-5xl font-bold tracking-tight text-center px-8">{item.label}</h1>
        <p className="text-white/50 mt-6 text-xl text-center px-12">Select an option to configure {item.label.toLowerCase()}.</p>
      </div>

      {/* Right Pane - Options */}
      <div className="w-2/3 h-full overflow-y-auto no-scrollbar py-24 px-24">
        <div className="flex flex-col gap-3">
          {options.map((opt, idx) => (
            <button
              key={opt.id}
              onClick={() => navigate(`/settings/${categoryId}`)}
              className="w-full text-left px-8 py-5 text-2xl font-medium transition-all duration-300 flex justify-between items-center rounded-2xl text-white/80 hover:bg-white/10 hover:text-white hover:scale-[1.02] hover:shadow-2xl group"
            >
              <span>{opt.label}</span>
              {idx === 0 && <Check size={28} className="text-white/50 group-hover:text-white/90 transition-colors" />}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
