import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate, useParams } from 'react-router-dom';
import { Play, ArrowLeft, Plus, Star, Calendar, ChevronRight } from 'lucide-react';
import { useUI } from '../contexts/UIContext';

export default function SeriesDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { showBackButtons } = useUI();

  // Mock data based on ID
  const series = {
    id,
    title: id === '1' ? 'Stranger Things' : 'Succession',
    image: `https://picsum.photos/seed/series${id}/1920/1080`,
    poster: `https://picsum.photos/seed/seriesposter${id}/400/600`,
    genre: 'Drama / Thriller',
    year: '2018 - Present',
    rating: 'TV-MA',
    score: '9.2',
    description: 'The Roy family is known for controlling the biggest media and entertainment company in the world. However, their world changes when their father steps down from the company.',
    creator: 'Jesse Armstrong',
    cast: ['Brian Cox', 'Jeremy Strong', 'Sarah Snook', 'Kieran Culkin'],
    seasons: [
      { id: 1, title: 'Season 1', episodes: 10, year: '2018' },
      { id: 2, title: 'Season 2', episodes: 10, year: '2019' },
      { id: 3, title: 'Season 3', episodes: 9, year: '2021' },
      { id: 4, title: 'Season 4', episodes: 10, year: '2023' },
    ]
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative w-full h-screen bg-black text-white font-sans overflow-y-auto no-scrollbar"
    >
      {/* Hero Background */}
      <div className="absolute top-0 left-0 w-full h-[90vh] z-0">
        <img 
          src={series.image} 
          alt={series.title} 
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-16 pt-12 pb-24 min-h-screen flex flex-col">
        {/* Back Button */}
        {showBackButtons && (
          <button 
            onClick={() => navigate(-1)}
            className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 text-white transition-colors backdrop-blur-md mb-auto"
          >
            <ArrowLeft size={28} />
          </button>
        )}

        {/* Series Info */}
        <div className="flex flex-col items-start max-w-3xl mt-auto pt-[20vh] mb-24">
          <h1 className="text-7xl font-bold tracking-tighter mb-6 text-shadow-lg drop-shadow-2xl">{series.title}</h1>
          
          <div className="flex items-center gap-4 text-white/90 mb-6 font-medium text-lg">
            <span className="text-green-500 font-bold">{series.score} Match</span>
            <span>{series.year}</span>
            <span className="px-2 py-0.5 border border-white/40 rounded-sm text-sm text-white/80">{series.rating}</span>
            <span>{series.seasons.length} Seasons</span>
            <span className="text-white/70 border border-white/20 px-2 py-0.5 rounded-sm text-sm">HD</span>
          </div>
          
          <p className="text-xl text-white mb-8 leading-relaxed text-shadow-md font-medium drop-shadow-md">
            {series.description}
          </p>
          
          <div className="flex flex-col gap-1 mb-10 text-white/70 text-sm">
            <p><span className="text-white/50">Starring:</span> <span className="hover:underline cursor-pointer">{series.cast.join(', ')}</span></p>
            <p><span className="text-white/50">Creator:</span> <span className="hover:underline cursor-pointer">{series.creator}</span></p>
            <p><span className="text-white/50">Genres:</span> <span className="hover:underline cursor-pointer">{series.genre}</span></p>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate(`/series/${series.id}/season/1`)}
              className="px-8 py-3 bg-white text-black rounded-md font-bold text-xl flex items-center gap-3 hover:bg-white/80 transition-colors"
            >
              <Play size={28} fill="currentColor" /> Play S1:E1
            </button>
            <button className="w-14 h-14 flex items-center justify-center rounded-full border-2 border-white/40 text-white hover:border-white hover:bg-white/10 transition-all duration-300">
              <Plus size={28} />
            </button>
          </div>
        </div>

        {/* Seasons List */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-6 text-white/90">Episodes</h2>
          <div className="flex flex-col max-w-4xl border-t border-white/20">
            {series.seasons.map((season) => (
              <motion.div
                key={season.id}
                whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                onClick={() => navigate(`/series/${series.id}/season/${season.id}`)}
                className="flex items-center justify-between p-6 border-b border-white/10 cursor-pointer transition-colors group"
              >
                <div className="flex items-center gap-6">
                  <div className="text-3xl font-bold text-white/40 group-hover:text-white transition-colors w-12">{season.id}</div>
                  <div>
                    <h3 className="text-xl font-bold text-white/90 group-hover:text-white transition-colors">{season.title}</h3>
                    <p className="text-white/50 mt-1 text-sm">{season.year} • {season.episodes} Episodes</p>
                  </div>
                </div>
                <ChevronRight size={28} className="text-white/30 group-hover:text-white transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
