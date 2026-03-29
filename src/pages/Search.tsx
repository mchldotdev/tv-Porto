import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Search as SearchIcon, Delete } from 'lucide-react';

const mockResults = [
  { id: 1, title: 'Stranger Things', category: 'Series', image: 'https://picsum.photos/seed/stranger/400/600' },
  { id: 2, title: 'The Crown', category: 'Series', image: 'https://picsum.photos/seed/crown/400/600' },
  { id: 3, title: 'Black Mirror', category: 'Series', image: 'https://picsum.photos/seed/black/400/600' },
  { id: 4, title: 'Breaking Bad', category: 'Series', image: 'https://picsum.photos/seed/breaking/400/600' },
  { id: 5, title: 'The Witcher', category: 'Series', image: 'https://picsum.photos/seed/witcher/400/600' },
  { id: 6, title: 'Money Heist', category: 'Series', image: 'https://picsum.photos/seed/money/400/600' },
  { id: 7, title: 'Dark', category: 'Series', image: 'https://picsum.photos/seed/dark/400/600' },
  { id: 8, title: 'Peaky Blinders', category: 'Series', image: 'https://picsum.photos/seed/peaky/400/600' },
  { id: 9, title: 'Inception', category: 'Movie', image: 'https://picsum.photos/seed/inception/400/600' },
  { id: 10, title: 'Interstellar', category: 'Movie', image: 'https://picsum.photos/seed/interstellar/400/600' },
  { id: 11, title: 'The Matrix', category: 'Movie', image: 'https://picsum.photos/seed/matrix/400/600' },
  { id: 12, title: 'Dune', category: 'Movie', image: 'https://picsum.photos/seed/dune/400/600' },
  { id: 13, title: 'The Batman', category: 'Movie', image: 'https://picsum.photos/seed/batman/400/600' },
  { id: 14, title: 'Oppenheimer', category: 'Movie', image: 'https://picsum.photos/seed/oppenheimer/400/600' },
  { id: 15, title: 'Barbie', category: 'Movie', image: 'https://picsum.photos/seed/barbie/400/600' },
  { id: 16, title: 'Succession', category: 'Series', image: 'https://picsum.photos/seed/succession/400/600' },
];

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split('');
const numbers = "1234567890".split('');

export default function Search() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus input for physical keyboard users
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleLetterClick = (letter: string) => {
    setQuery(prev => prev + letter);
    inputRef.current?.focus();
  };

  const handleDelete = () => {
    setQuery(prev => prev.slice(0, -1));
    inputRef.current?.focus();
  };

  const handleSpace = () => {
    setQuery(prev => prev + ' ');
    inputRef.current?.focus();
  };

  const filteredResults = query.trim() === '' 
    ? [] 
    : mockResults.filter(r => r.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.4 }}
      className="absolute inset-0 w-full h-screen bg-transparent text-white flex flex-col font-sans overflow-hidden z-50"
    >
      {/* Header & Input Area */}
      <div className="w-full pt-16 px-24 flex flex-col items-center relative z-10">
        <button 
          onClick={() => navigate('/home')}
          className="absolute top-16 left-16 w-12 h-12 rounded-full bg-[#1c1c1e] flex items-center justify-center hover:bg-white/20 hover:text-white transition-all duration-300"
        >
          <ChevronLeft size={28} />
        </button>

        <div className="w-full max-w-4xl relative flex items-center mt-4">
          <SearchIcon size={40} className="absolute left-6 text-white/40" />
          <input 
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search movies, series, and more..."
            className="w-full bg-[#1c1c1e] text-white text-4xl font-light py-8 pl-24 pr-24 rounded-3xl outline-none focus:ring-2 focus:ring-white/30 transition-all shadow-2xl"
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="absolute right-8 text-white/40 hover:text-white transition-colors text-lg font-medium"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* On-Screen Keyboard */}
      <div className="w-full max-w-5xl mx-auto mt-12 px-12 flex flex-col gap-4 z-10">
        <div className="flex justify-center flex-wrap gap-3">
          {alphabet.map(letter => (
            <button
              key={letter}
              onClick={() => handleLetterClick(letter)}
              className="w-14 h-14 rounded-full bg-[#1c1c1e] text-2xl font-medium flex items-center justify-center hover:bg-white hover:text-black hover:scale-110 transition-all duration-200"
            >
              {letter}
            </button>
          ))}
        </div>
        <div className="flex justify-center flex-wrap gap-3">
          {numbers.map(num => (
            <button
              key={num}
              onClick={() => handleLetterClick(num)}
              className="w-14 h-14 rounded-full bg-[#1c1c1e] text-2xl font-medium flex items-center justify-center hover:bg-white hover:text-black hover:scale-110 transition-all duration-200"
            >
              {num}
            </button>
          ))}
          <button
            onClick={handleSpace}
            className="px-8 h-14 rounded-full bg-[#1c1c1e] text-xl font-medium flex items-center justify-center hover:bg-white hover:text-black hover:scale-105 transition-all duration-200"
          >
            Space
          </button>
          <button
            onClick={handleDelete}
            className="px-6 h-14 rounded-full bg-[#1c1c1e] text-xl font-medium flex items-center justify-center hover:bg-white hover:text-black hover:scale-105 transition-all duration-200"
          >
            <Delete size={24} />
          </button>
        </div>
      </div>

      {/* Results Area */}
      <div className="flex-1 w-full mt-12 px-24 overflow-y-auto no-scrollbar pb-24 relative z-0">
        {query.trim() === '' ? (
          <div className="w-full h-full flex items-center justify-center text-white/30 text-2xl font-light">
            Type to start searching
          </div>
        ) : filteredResults.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            <AnimatePresence>
              {filteredResults.map((result, index) => (
                <motion.div
                  key={result.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                  className="flex flex-col gap-3 group cursor-pointer"
                >
                  <div className="aspect-[2/3] rounded-xl overflow-hidden relative shadow-lg group-hover:shadow-2xl group-hover:scale-105 transition-all duration-300 group-hover:ring-4 ring-white/80">
                    <img 
                      src={result.image} 
                      alt={result.title} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-white/90">{result.category}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-medium text-white/80 group-hover:text-white transition-colors truncate">{result.title}</h3>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white/30 text-2xl font-light">
            No results found for "{query}"
          </div>
        )}
      </div>
    </motion.div>
  );
}
