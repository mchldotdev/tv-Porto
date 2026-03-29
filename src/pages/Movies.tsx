import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Play, Search, Settings, Info, Home, Film, Tv, Star, Youtube } from 'lucide-react';

const movieCategories = [
  {
    title: "Trending Now",
    movies: [
      { id: 1, title: 'Inception', image: 'https://picsum.photos/seed/inception/400/600', genre: 'Sci-Fi' },
      { id: 2, title: 'Interstellar', image: 'https://picsum.photos/seed/interstellar/400/600', genre: 'Sci-Fi' },
      { id: 3, title: 'The Matrix', image: 'https://picsum.photos/seed/matrix/400/600', genre: 'Action' },
      { id: 4, title: 'Dune', image: 'https://picsum.photos/seed/dune/400/600', genre: 'Sci-Fi' },
      { id: 5, title: 'The Batman', image: 'https://picsum.photos/seed/batman/400/600', genre: 'Action' },
      { id: 6, title: 'Oppenheimer', image: 'https://picsum.photos/seed/oppenheimer/400/600', genre: 'Drama' },
      { id: 7, title: 'Barbie', image: 'https://picsum.photos/seed/barbie/400/600', genre: 'Comedy' },
      { id: 8, title: 'Avatar', image: 'https://picsum.photos/seed/avatar/400/600', genre: 'Sci-Fi' },
    ]
  },
  {
    title: "Action & Adventure",
    movies: [
      { id: 9, title: 'Gladiator', image: 'https://picsum.photos/seed/gladiator/400/600', genre: 'Action' },
      { id: 12, title: 'Mad Max', image: 'https://picsum.photos/seed/madmax/400/600', genre: 'Action' },
      { id: 13, title: 'John Wick', image: 'https://picsum.photos/seed/johnwick/400/600', genre: 'Action' },
      { id: 14, title: 'Die Hard', image: 'https://picsum.photos/seed/diehard/400/600', genre: 'Action' },
      { id: 15, title: 'Terminator 2', image: 'https://picsum.photos/seed/t2/400/600', genre: 'Action' },
      { id: 16, title: 'Avengers', image: 'https://picsum.photos/seed/avengers/400/600', genre: 'Action' },
      { id: 17, title: 'Jurassic Park', image: 'https://picsum.photos/seed/jurassic/400/600', genre: 'Action' },
      { id: 18, title: 'Indiana Jones', image: 'https://picsum.photos/seed/indiana/400/600', genre: 'Action' },
    ]
  },
  {
    title: "Critically Acclaimed",
    movies: [
      { id: 10, title: 'Joker', image: 'https://picsum.photos/seed/joker/400/600', genre: 'Drama' },
      { id: 11, title: 'Parasite', image: 'https://picsum.photos/seed/parasite/400/600', genre: 'Thriller' },
      { id: 19, title: 'The Godfather', image: 'https://picsum.photos/seed/godfather/400/600', genre: 'Drama' },
      { id: 20, title: 'Pulp Fiction', image: 'https://picsum.photos/seed/pulp/400/600', genre: 'Drama' },
      { id: 21, title: 'Schindler\'s List', image: 'https://picsum.photos/seed/schindler/400/600', genre: 'Drama' },
      { id: 22, title: 'Goodfellas', image: 'https://picsum.photos/seed/goodfellas/400/600', genre: 'Drama' },
      { id: 23, title: 'Fight Club', image: 'https://picsum.photos/seed/fightclub/400/600', genre: 'Drama' },
      { id: 24, title: 'Forrest Gump', image: 'https://picsum.photos/seed/forrest/400/600', genre: 'Drama' },
    ]
  }
];

export default function Movies() {
  const navigate = useNavigate();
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
            <button onClick={() => navigate('/movies')} className="text-white flex items-center gap-2"><Film size={16} /> Movies</button>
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
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" className="w-full h-full object-cover" />
          </div>
        </div>
      </header>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar w-full pb-24">
        {/* Hero Section */}
        <div className="relative w-full h-[85vh] shrink-0">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/seed/dunemovie/1920/1080" 
            alt="Featured Movie" 
            className="w-full h-full object-cover opacity-80"
            referrerPolicy="no-referrer"
          />
          {/* Netflix-style bottom fade */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent" />
        </div>
        
        <div className="absolute bottom-[15%] left-0 w-full px-16 flex flex-col items-start z-10">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Dune_logo.svg/1200px-Dune_logo.svg.png" 
            alt="DUNE" 
            className="h-24 object-contain mb-6 filter drop-shadow-lg"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextElementSibling?.classList.remove('hidden');
            }}
          />
          <h1 className="text-7xl font-bold tracking-tighter mb-4 text-shadow-lg hidden">DUNE: PART TWO</h1>
          <p className="text-xl text-white max-w-2xl mb-8 line-clamp-3 text-shadow-md font-medium drop-shadow-md">
            Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.
          </p>
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/movie/1')} className="px-8 py-3 bg-white text-black rounded-md font-bold text-xl flex items-center gap-3 hover:bg-white/80 transition-colors">
              <Play size={28} fill="currentColor" /> Play
            </button>
            <button onClick={() => navigate('/movie/1')} className="px-8 py-3 bg-gray-500/70 text-white rounded-md font-bold text-xl flex items-center gap-3 hover:bg-gray-500/50 transition-colors">
              <Info size={28} /> More Info
            </button>
          </div>
        </div>
      </div>

      {/* Movies Rows */}
      <div className="z-10 -mt-24 relative flex flex-col gap-12">
        {movieCategories.map((category, catIndex) => (
          <div key={category.title} className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold px-16 text-white/90">{category.title}</h2>
            <div className="flex gap-4 overflow-x-auto no-scrollbar px-16 pb-8 pt-4 snap-x">
              {category.movies.map((movie, index) => (
                <motion.div
                  key={movie.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 + catIndex * 0.1 }}
                  onClick={() => navigate(`/movie/${movie.id}`)}
                  className="w-48 md:w-56 shrink-0 snap-start cursor-pointer group relative transition-all duration-300 hover:scale-105 hover:z-20 origin-bottom"
                >
                  <div className="aspect-[2/3] rounded-md overflow-hidden relative shadow-md group-hover:shadow-2xl">
                    <img 
                      src={movie.image} 
                      alt={movie.title} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                      <h3 className="text-sm font-bold text-white truncate">{movie.title}</h3>
                      <span className="text-xs font-medium text-white/70">{movie.genre}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
    </motion.div>
  );
}
