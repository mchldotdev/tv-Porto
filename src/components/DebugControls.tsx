import { useState } from 'react';
import { Settings2 } from 'lucide-react';
import { useUI } from '../contexts/UIContext';

export default function DebugControls() {
  const { showBackButtons, setShowBackButtons } = useUI();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-[9999] flex flex-col items-end gap-2">
      {isOpen && (
        <div className="bg-black/80 backdrop-blur-md border border-white/20 p-4 rounded-xl text-white shadow-2xl">
          <h3 className="text-sm font-bold mb-3 opacity-70 uppercase tracking-wider">Dev Controls</h3>
          <label className="flex items-center gap-3 cursor-pointer">
            <input 
              type="checkbox" 
              checked={showBackButtons}
              onChange={(e) => setShowBackButtons(e.target.checked)}
              className="w-4 h-4 accent-white"
            />
            <span className="text-sm font-medium">Show Back Buttons</span>
          </label>
        </div>
      )}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white transition-colors"
      >
        <Settings2 size={18} />
      </button>
    </div>
  );
}
