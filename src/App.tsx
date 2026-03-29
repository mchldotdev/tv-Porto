import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Launcher from './pages/Launcher';
import Dashboard from './pages/Dashboard';
import MainApp from './pages/MainApp';
import Settings from './pages/Settings';
import SettingsCategory from './pages/SettingsCategory';
import SettingsDetail from './pages/SettingsDetail';
import Search from './pages/Search';
import Movies from './pages/Movies';
import Series from './pages/Series';
import Player from './pages/Player';
import Youtube from './pages/Youtube';
import NotConnected from './pages/NotConnected';
import MovieDetail from './pages/MovieDetail';
import SeriesDetail from './pages/SeriesDetail';
import SeasonDetail from './pages/SeasonDetail';
import { UIProvider } from './contexts/UIContext';
import DebugControls from './components/DebugControls';

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} className="w-full h-full">
        <Routes location={location}>
          <Route path="/" element={<Launcher />} />
          <Route path="/home" element={<Dashboard />} />
        <Route path="/legacy-home" element={<MainApp />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="/series" element={<Series />} />
        <Route path="/series/:id" element={<SeriesDetail />} />
        <Route path="/series/:id/season/:seasonId" element={<SeasonDetail />} />
        <Route path="/youtube" element={<Youtube />} />
        <Route path="/player" element={<Player />} />
        <Route path="/not-connected" element={<NotConnected />} />
        <Route path="/search" element={<Search />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/settings/:categoryId" element={<SettingsCategory />} />
        <Route path="/settings/:categoryId/:settingId" element={<SettingsDetail />} />
      </Routes>
    </motion.div>
  </AnimatePresence>
);
}

export default function App() {
  return (
    <UIProvider>
      <Router>
        <AnimatedRoutes />
        <DebugControls />
      </Router>
    </UIProvider>
  );
}
