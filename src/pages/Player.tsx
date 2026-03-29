import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Play, Pause, Volume2, VolumeX, Maximize } from 'lucide-react';
import { useUI } from '../contexts/UIContext';

export default function Player() {
  const navigate = useNavigate();
  const { showBackButtons } = useUI();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showControls, setShowControls] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const controlsTimeoutRef = useRef<NodeJS.Timeout>();

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => setShowControls(false), 3000);
  };

  useEffect(() => {
    handleMouseMove();
    return () => {
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      const total = videoRef.current.duration;
      setProgress((current / total) * 100);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      document.documentElement.requestFullscreen();
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (videoRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percentage = x / rect.width;
      videoRef.current.currentTime = percentage * videoRef.current.duration;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 bg-black z-50 flex items-center justify-center font-sans"
      onMouseMove={handleMouseMove}
      onClick={handleMouseMove}
    >
      <video
        ref={videoRef}
        src="https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
        className="w-full h-full object-contain"
        autoPlay
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => setIsPlaying(false)}
        onClick={togglePlay}
      />

      <AnimatePresence>
        {showControls && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 pointer-events-none flex flex-col justify-between"
          >
            {/* Top Bar */}
            <div className="w-full p-8 bg-gradient-to-b from-black/80 via-black/40 to-transparent flex items-center gap-6 pointer-events-auto">
              {showBackButtons && (
                <button 
                  onClick={() => navigate(-1)}
                  className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 text-white transition-colors backdrop-blur-md"
                >
                  <ChevronLeft size={28} />
                </button>
              )}
              <h1 className="text-2xl font-bold text-white tracking-wide text-shadow-md">Big Buck Bunny</h1>
            </div>

            {/* Bottom Bar */}
            <div className="w-full p-8 bg-gradient-to-t from-black/90 via-black/60 to-transparent flex flex-col gap-6 pointer-events-auto">
              {/* Progress Bar */}
              <div 
                className="w-full h-2 bg-white/20 rounded-full overflow-hidden cursor-pointer relative group"
                onClick={handleSeek}
              >
                <div 
                  className="absolute top-0 left-0 h-full bg-white transition-all duration-100 ease-linear group-hover:bg-blue-400"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between text-white px-2">
                <div className="flex items-center gap-8">
                  <button onClick={togglePlay} className="hover:scale-110 transition-transform">
                    {isPlaying ? <Pause size={36} fill="currentColor" /> : <Play size={36} fill="currentColor" />}
                  </button>
                  <button onClick={toggleMute} className="hover:scale-110 transition-transform text-white/80 hover:text-white">
                    {isMuted ? <VolumeX size={28} /> : <Volume2 size={28} />}
                  </button>
                </div>
                
                <button onClick={toggleFullscreen} className="hover:scale-110 transition-transform text-white/80 hover:text-white">
                  <Maximize size={28} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
