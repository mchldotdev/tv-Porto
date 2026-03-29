import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate, useParams } from 'react-router-dom';
import { Play, ArrowLeft, Clock } from 'lucide-react';
import { useUI } from '../contexts/UIContext';

export default function SeasonDetail() {
  const navigate = useNavigate();
  const { id, seasonId } = useParams();
  const { showBackButtons } = useUI();

  // Mock data
  const seriesTitle = id === '1' ? 'Stranger Things' : 'Succession';
  const seasonTitle = `Season ${seasonId}`;
  
  const episodes = Array.from({ length: 10 }).map((_, i) => ({
    id: i + 1,
    title: `Episode ${i + 1}`,
    description: 'The family gathers to discuss the future of the company, but tensions rise as old secrets are revealed. A surprising alliance is formed.',
    duration: '58m',
    image: `https://picsum.photos/seed/ep${id}${seasonId}${i}/600/337`
  }));

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative w-full h-screen bg-black text-white font-sans overflow-y-auto no-scrollbar"
    >
      {/* Header */}
      <div className="sticky top-0 z-50 px-16 py-8 bg-black/95 backdrop-blur-xl border-b border-white/10 flex items-center gap-6">
        {showBackButtons && (
          <button 
            onClick={() => navigate(-1)}
            className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 text-white transition-colors"
          >
            <ArrowLeft size={28} />
          </button>
        )}
        <div>
          <h1 className="text-4xl font-bold tracking-tight">{seriesTitle}</h1>
          <p className="text-white/60 text-lg font-medium mt-1">{seasonTitle}</p>
        </div>
      </div>

      {/* Episodes List */}
      <div className="px-16 py-12 max-w-5xl mx-auto">
        <div className="flex flex-col border-t border-white/20">
          {episodes.map((episode, index) => (
            <motion.div
              key={episode.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => navigate('/player')}
              className="flex flex-col md:flex-row gap-6 items-center p-6 border-b border-white/10 hover:bg-white/5 cursor-pointer transition-colors group"
            >
              <div className="text-3xl font-bold text-white/30 w-12 shrink-0 text-center group-hover:text-white transition-colors">
                {episode.id}
              </div>
              
              <div className="relative w-full md:w-64 aspect-video rounded-md overflow-hidden shrink-0 shadow-md">
                <img 
                  src={episode.image} 
                  alt={episode.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-12 h-12 bg-black/60 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/20">
                    <Play size={24} fill="currentColor" className="ml-1" />
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col gap-2 flex-1">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold group-hover:text-white text-white/90 transition-colors">{episode.title}</h3>
                  <span className="text-white/50 text-sm font-medium">{episode.duration}</span>
                </div>
                <p className="text-white/60 leading-relaxed text-sm line-clamp-3">
                  {episode.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
