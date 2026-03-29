import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Play, Search, Settings, Home, Film, Tv, Star, Youtube as YoutubeIcon } from 'lucide-react';

const recommendedVideos = [
  { id: 1, title: 'The Future of AI in 2026', channel: 'Tech Vision', views: '1.2M views', time: '2 days ago', image: 'https://picsum.photos/seed/ai/600/337', duration: '14:20' },
  { id: 2, title: '100 Days Building a Modern Cabin', channel: 'Maker Space', views: '3.4M views', time: '1 week ago', image: 'https://picsum.photos/seed/cabin/600/337', duration: '45:12' },
  { id: 3, title: 'Exploring the Deepest Ocean', channel: 'Nature Docs', views: '890K views', time: '3 days ago', image: 'https://picsum.photos/seed/ocean/600/337', duration: '22:15' },
  { id: 4, title: 'Ultimate Desk Setup Tour', channel: 'Workspace', views: '2.1M views', time: '5 days ago', image: 'https://picsum.photos/seed/desk/600/337', duration: '18:40' },
  { id: 5, title: 'Cooking a 5-Star Meal at Home', channel: 'Chef Life', views: '1.5M views', time: '1 day ago', image: 'https://picsum.photos/seed/cooking/600/337', duration: '12:05' },
  { id: 6, title: 'Cinematic Travel: Japan', channel: 'Wanderlust', views: '4.2M views', time: '2 weeks ago', image: 'https://picsum.photos/seed/japan/600/337', duration: '08:30' },
];

const subscriptions = [
  { id: 1, name: 'Tech Vision', avatar: 'https://picsum.photos/seed/ch1/100/100', hasNew: true },
  { id: 2, name: 'Maker Space', avatar: 'https://picsum.photos/seed/ch2/100/100', hasNew: false },
  { id: 3, name: 'Nature Docs', avatar: 'https://picsum.photos/seed/ch3/100/100', hasNew: true },
  { id: 4, name: 'Workspace', avatar: 'https://picsum.photos/seed/ch4/100/100', hasNew: true },
  { id: 5, name: 'Chef Life', avatar: 'https://picsum.photos/seed/ch5/100/100', hasNew: false },
  { id: 6, name: 'Wanderlust', avatar: 'https://picsum.photos/seed/ch6/100/100', hasNew: false },
  { id: 7, name: 'Gaming Hub', avatar: 'https://picsum.photos/seed/ch7/100/100', hasNew: true },
  { id: 8, name: 'Music Daily', avatar: 'https://picsum.photos/seed/ch8/100/100', hasNew: false },
];

export default function Youtube() {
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
      className="relative w-full h-screen bg-[#0f0f0f] text-white font-sans overflow-hidden flex flex-col"
    >
      {/* Top Navigation */}
      <header className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between w-full px-16 pt-12 pb-8 bg-gradient-to-b from-[#0f0f0f] to-transparent">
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
            <button onClick={() => navigate('/movies')} className="hover:text-white transition-colors flex items-center gap-2"><Film size={16} /> Movies</button>
            <button onClick={() => navigate('/series')} className="hover:text-white transition-colors flex items-center gap-2"><Tv size={16} /> Series</button>
            <button onClick={() => navigate('/youtube')} className="text-white flex items-center gap-2"><YoutubeIcon size={16} /> YouTube</button>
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

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-16 pt-36 pb-24 z-10 relative">
        
        {/* Subscriptions Row */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <YoutubeIcon size={28} className="text-red-500" />
            Subscriptions
          </h2>
          <div className="flex gap-6 overflow-x-auto no-scrollbar pb-4">
            {subscriptions.map((sub, index) => (
              <motion.div
                key={sub.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex flex-col items-center gap-3 group cursor-pointer min-w-[100px]"
              >
                <div className="relative">
                  <div className={`w-20 h-20 rounded-full overflow-hidden border-2 transition-all duration-300 group-hover:scale-110 ${sub.hasNew ? 'border-blue-500' : 'border-transparent'}`}>
                    <img src={sub.avatar} alt={sub.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  {sub.hasNew && <div className="absolute bottom-0 right-0 w-4 h-4 bg-blue-500 rounded-full border-2 border-[#0f0f0f]" />}
                </div>
                <span className="text-sm font-medium text-white/70 group-hover:text-white transition-colors text-center truncate w-full">{sub.name}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recommended Videos Grid */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Recommended</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recommendedVideos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex flex-col gap-4 group cursor-pointer"
                onClick={() => navigate('/player')}
              >
                <div className="aspect-video rounded-xl overflow-hidden relative shadow-lg group-hover:shadow-2xl group-hover:scale-105 transition-all duration-300 group-hover:ring-4 ring-white/80">
                  <img 
                    src={video.image} 
                    alt={video.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-medium px-2 py-1 rounded">
                    {video.duration}
                  </div>
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-16 h-16 bg-black/50 rounded-full flex items-center justify-center backdrop-blur-md">
                      <Play size={32} fill="currentColor" className="text-white ml-1" />
                    </div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 mt-1">
                    <img src={`https://picsum.photos/seed/ch${video.id}/100/100`} alt={video.channel} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-lg font-medium text-white group-hover:text-white transition-colors line-clamp-2 leading-tight">{video.title}</h3>
                    <span className="text-sm text-white/60 mt-1">{video.channel}</span>
                    <span className="text-sm text-white/60">{video.views} • {video.time}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
