import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate, useParams } from 'react-router-dom';
import { Play, ArrowLeft, Plus, Star, Clock, Calendar } from 'lucide-react';
import { useUI } from '../contexts/UIContext';

export default function MovieDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { showBackButtons } = useUI();

  // Mock data based on ID
  const movie = {
    id,
    title: id === '1' ? 'Inception' : 'Dune: Part Two',
    image: `https://picsum.photos/seed/movie${id}/1920/1080`,
    poster: `https://picsum.photos/seed/movieposter${id}/400/600`,
    genre: 'Sci-Fi / Action',
    year: '2024',
    duration: '2h 46m',
    rating: 'PG-13',
    score: '8.8',
    description: 'Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the known universe, he endeavors to prevent a terrible future only he can foresee.',
    director: 'Denis Villeneuve',
    cast: ['Timothée Chalamet', 'Zendaya', 'Rebecca Ferguson', 'Javier Bardem']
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
          src={movie.image} 
          alt={movie.title} 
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

        {/* Movie Info */}
        <div className="flex flex-col items-start max-w-3xl mt-auto pt-[30vh]">
          <h1 className="text-7xl font-bold tracking-tighter mb-6 text-shadow-lg drop-shadow-2xl">{movie.title}</h1>
          
          <div className="flex items-center gap-4 text-white/90 mb-6 font-medium text-lg">
            <span className="text-green-500 font-bold">{movie.score} Match</span>
            <span>{movie.year}</span>
            <span className="px-2 py-0.5 border border-white/40 rounded-sm text-sm text-white/80">{movie.rating}</span>
            <span>{movie.duration}</span>
            <span className="text-white/70 border border-white/20 px-2 py-0.5 rounded-sm text-sm">HD</span>
          </div>
          
          <p className="text-xl text-white mb-8 leading-relaxed text-shadow-md font-medium drop-shadow-md">
            {movie.description}
          </p>
          
          <div className="flex flex-col gap-1 mb-10 text-white/70 text-sm">
            <p><span className="text-white/50">Starring:</span> <span className="hover:underline cursor-pointer">{movie.cast.join(', ')}</span></p>
            <p><span className="text-white/50">Director:</span> <span className="hover:underline cursor-pointer">{movie.director}</span></p>
            <p><span className="text-white/50">Genres:</span> <span className="hover:underline cursor-pointer">{movie.genre}</span></p>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/player')}
              className="px-8 py-3 bg-white text-black rounded-md font-bold text-xl flex items-center gap-3 hover:bg-white/80 transition-colors"
            >
              <Play size={28} fill="currentColor" /> Play
            </button>
            <button className="w-14 h-14 flex items-center justify-center rounded-full border-2 border-white/40 text-white hover:border-white hover:bg-white/10 transition-all duration-300">
              <Plus size={28} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
