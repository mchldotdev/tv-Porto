import { Play, Music } from 'lucide-react';

export const tvApps = [
  { id: 'netflix', name: 'Netflix', bg: 'bg-[#E50914]', text: 'N', textClass: 'text-4xl font-black' },
  { id: 'prime', name: 'Prime Video', bg: 'bg-[#00A8E1]', text: 'prime', textClass: 'text-lg font-bold italic' },
  { id: 'disney', name: 'Disney+', bg: 'bg-[#113CCF]', text: 'Disney+', textClass: 'text-sm font-bold' },
  { id: 'hulu', name: 'Hulu', bg: 'bg-[#1CE783]', text: 'hulu', textClass: 'text-black text-2xl font-bold tracking-tighter' },
  { id: 'max', name: 'Max', bg: 'bg-[#002BE7]', text: 'MAX', textClass: 'text-xl font-black tracking-widest' },
  { id: 'youtube', name: 'YouTube', bg: 'bg-white text-[#FF0000]', icon: <Play fill="currentColor" size={36} /> },
  { id: 'spotify', name: 'Spotify', bg: 'bg-[#1DB954] text-black', icon: <Music fill="currentColor" size={36} /> },
  { id: 'apple', name: 'Apple TV', bg: 'bg-black border border-white/20', text: 'tv', textClass: 'text-3xl font-bold tracking-tighter' },
];
