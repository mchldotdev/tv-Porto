import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Clock, 
  TrendingUp, 
  Tv, 
  Film, 
  Youtube, 
  Settings, 
  Search, 
  User, 
  Bell, 
  CloudSun,
  Play,
  ChevronRight,
  Activity,
  HardDrive,
  Wifi
} from 'lucide-react';
import { tvApps } from '../data';

export default function Dashboard() {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState('');
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      setCurrentDate(now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const continueWatching = [
    { id: 1, title: 'Stranger Things', episode: 'S4:E7', progress: 75, image: 'https://picsum.photos/seed/st1/400/225' },
    { id: 2, title: 'The Bear', episode: 'S2:E3', progress: 30, image: 'https://picsum.photos/seed/bear1/400/225' },
    { id: 3, title: 'Succession', episode: 'S4:E10', progress: 90, image: 'https://picsum.photos/seed/succ1/400/225' },
  ];

  const topPicks = [
    { id: 1, title: 'Inception', rating: '9.2', image: 'https://picsum.photos/seed/inc1/300/450' },
    { id: 2, title: 'Interstellar', rating: '8.9', image: 'https://picsum.photos/seed/int1/300/450' },
    { id: 3, title: 'The Dark Knight', rating: '9.5', image: 'https://picsum.photos/seed/tdk1/300/450' },
    { id: 4, title: 'Dune: Part Two', rating: '9.0', image: 'https://picsum.photos/seed/dune2/300/450' },
  ];

  return (
    <div className="flex h-screen bg-[#050505] text-white font-sans overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-24 flex flex-col items-center py-8 border-r border-white/5 bg-black/40 backdrop-blur-xl z-50">
        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-black mb-12 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
          <Play size={24} fill="currentColor" />
        </div>
        
        <nav className="flex flex-col gap-8 flex-1">
          <button onClick={() => navigate('/home')} className="p-3 rounded-xl bg-white/10 text-white shadow-lg"><LayoutDashboard size={24} /></button>
          <button onClick={() => navigate('/movies')} className="p-3 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-all"><Film size={24} /></button>
          <button onClick={() => navigate('/series')} className="p-3 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-all"><Tv size={24} /></button>
          <button onClick={() => navigate('/youtube')} className="p-3 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-all"><Youtube size={24} /></button>
          <button onClick={() => navigate('/search')} className="p-3 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-all"><Search size={24} /></button>
        </nav>

        <div className="flex flex-col gap-6 mt-auto">
          <button onClick={() => navigate('/settings')} className="p-3 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-all"><Settings size={24} /></button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gray-700 to-gray-500 border border-white/10 overflow-hidden">
            <img src="https://picsum.photos/seed/avatar/100/100" alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-y-auto no-scrollbar relative">
        {/* Background Glows */}
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[100px] rounded-full pointer-events-none" />

        {/* Header Section */}
        <header className="px-12 py-8 flex items-center justify-between sticky top-0 bg-[#050505]/80 backdrop-blur-md z-40">
          <div>
            <h1 className="text-sm font-bold uppercase tracking-[0.3em] text-white/40 mb-1">Dashboard</h1>
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold tracking-tight">{currentDate}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
              <span className="text-3xl font-light text-white/60">{currentTime}</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10">
              <CloudSun size={18} className="text-yellow-400" />
              <span className="text-sm font-medium">24°C Sunny</span>
            </div>
            <button className="relative p-2 text-white/60 hover:text-white transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-[#050505]" />
            </button>
          </div>
        </header>

        <div className="px-12 pb-12 flex flex-col gap-12">
          {/* Top Widgets Row */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Featured Widget */}
            <div className="lg:col-span-2 relative h-64 rounded-3xl overflow-hidden group cursor-pointer shadow-2xl">
              <img 
                src="https://picsum.photos/seed/featured/1200/600" 
                alt="Featured" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8">
                <div className="px-3 py-1 rounded-full bg-red-600 text-[10px] font-bold uppercase tracking-widest mb-3 inline-block">Live Now</div>
                <h2 className="text-4xl font-bold mb-2 tracking-tight">Formula 1: Monaco GP</h2>
                <p className="text-white/60 text-lg">Qualifying Session • Live from Monte Carlo</p>
              </div>
              <div className="absolute top-6 right-6">
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
                  <TrendingUp size={20} />
                </div>
              </div>
            </div>

            {/* System Status Widget */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col justify-between backdrop-blur-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold tracking-tight">System Status</h3>
                <Activity size={20} className="text-green-400" />
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                    <Wifi size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white/60">Network Speed</span>
                      <span className="font-bold">850 Mbps</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full w-[85%]" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400">
                    <HardDrive size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white/60">Storage Used</span>
                      <span className="font-bold">1.2 TB / 2 TB</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500 rounded-full w-[60%]" />
                    </div>
                  </div>
                </div>
              </div>

              <button className="mt-8 w-full py-3 rounded-xl bg-white/5 border border-white/10 text-sm font-bold hover:bg-white/10 transition-colors">
                Run Diagnostics
              </button>
            </div>
          </section>

          {/* Continue Watching */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Clock size={20} className="text-blue-400" />
                <h3 className="text-2xl font-bold tracking-tight">Continue Watching</h3>
              </div>
              <button className="text-sm font-bold text-white/40 hover:text-white transition-colors flex items-center gap-1">
                View History <ChevronRight size={16} />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {continueWatching.map((item) => (
                <div key={item.id} className="group cursor-pointer">
                  <div className="relative aspect-video rounded-2xl overflow-hidden mb-3 shadow-xl">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                      <div className="h-full bg-blue-500" style={{ width: `${item.progress}%` }} />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-2xl">
                        <Play size={20} fill="currentColor" className="ml-1" />
                      </div>
                    </div>
                  </div>
                  <h4 className="font-bold text-lg mb-0.5">{item.title}</h4>
                  <p className="text-white/40 text-sm font-medium">{item.episode} • {item.progress}% watched</p>
                </div>
              ))}
            </div>
          </section>

          {/* Apps Row */}
          <section>
            <h3 className="text-2xl font-bold tracking-tight mb-6">Your Services</h3>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4">
              {tvApps.map((app) => (
                <button 
                  key={app.id}
                  className={`relative w-32 h-32 shrink-0 rounded-3xl flex items-center justify-center shadow-xl hover:scale-110 transition-all duration-300 group ${app.bg}`}
                >
                  {app.icon || <span className={app.textClass || 'text-2xl font-black'}>{app.text}</span>}
                  <div className="absolute -bottom-8 left-0 right-0 text-center text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity text-white/60">
                    {app.name}
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Top Picks Grid */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp size={20} className="text-purple-400" />
              <h3 className="text-2xl font-bold tracking-tight">Top Picks for You</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {topPicks.map((pick) => (
                <div key={pick.id} className="group cursor-pointer">
                  <div className="relative aspect-[2/3] rounded-2xl overflow-hidden mb-3 shadow-2xl">
                    <img 
                      src={pick.image} 
                      alt={pick.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 px-2 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-xs font-bold text-yellow-400 flex items-center gap-1">
                      ★ {pick.rating}
                    </div>
                  </div>
                  <h4 className="font-bold text-lg">{pick.title}</h4>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
