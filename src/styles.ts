import React from 'react';

export interface BackgroundStyle {
  id: string;
  name: string;
  description: string;
  className: string;
  overlay?: React.ReactNode;
}

export const tvBackgrounds: BackgroundStyle[] = [
  {
    id: 'vibrant-sunset',
    name: 'Vibrant Sunset',
    description: 'A blazing mix of hot pink, orange, and deep purple.',
    className: 'bg-gradient-to-br from-pink-500 via-orange-500 to-purple-700',
  },
  {
    id: 'neon-cyberpunk',
    name: 'Neon Cyberpunk',
    description: 'High-energy cyan and magenta neon lights.',
    className: 'bg-gradient-to-r from-cyan-400 via-purple-500 to-fuchsia-500',
  },
  {
    id: 'tropical-ocean',
    name: 'Tropical Ocean',
    description: 'Vivid teals and bright blues of a coral reef.',
    className: 'bg-gradient-to-tl from-teal-300 via-cyan-500 to-blue-700',
  },
  {
    id: 'holographic-foil',
    name: 'Holographic Foil',
    description: 'Iridescent blend of pastel and bright neon colors.',
    className: 'bg-gradient-to-tr from-fuchsia-400 via-cyan-300 to-yellow-300',
  },
  {
    id: 'northern-lights',
    name: 'Northern Lights',
    description: 'Sweeping bright greens, teals, and deep purples.',
    className: 'bg-gradient-to-b from-green-400 via-teal-500 to-purple-800',
  },
  {
    id: 'candy-dream',
    name: 'Candy Dream',
    description: 'Playful and bright pinks, light blues, and yellows.',
    className: 'bg-gradient-to-r from-pink-400 via-purple-300 to-cyan-300',
  },
  {
    id: 'deep-nebula',
    name: 'Deep Nebula',
    description: 'Rich, saturated purples, pinks, and cosmic blues.',
    className: 'bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-fuchsia-500 via-purple-700 to-indigo-900',
  },
  {
    id: 'electric-indigo',
    name: 'Electric Indigo',
    description: 'A shocking transition from vibrant violet to deep blue.',
    className: 'bg-gradient-to-bl from-indigo-400 via-purple-500 to-blue-800',
  },
  {
    id: 'synthwave-80s',
    name: '80s Synthwave',
    description: 'Retro-futuristic hot pink, purple, and sunset orange.',
    className: 'bg-gradient-to-t from-orange-400 via-pink-500 to-purple-800',
  },
  {
    id: 'emerald-city',
    name: 'Emerald City',
    description: 'Brilliant greens mixed with golden yellow highlights.',
    className: 'bg-gradient-to-br from-emerald-400 via-green-500 to-teal-800',
  },
  {
    id: 'liquid-gold',
    name: 'Liquid Gold',
    description: 'Rich, flowing yellows, golds, and deep ambers.',
    className: 'bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-600',
  },
  {
    id: 'amethyst-glow',
    name: 'Amethyst Glow',
    description: 'Bright, jewel-toned purples and magentas.',
    className: 'bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-fuchsia-400 via-purple-500 to-violet-800',
  },
  {
    id: 'coral-reef',
    name: 'Coral Reef',
    description: 'Vibrant coral pink, orange, and turquoise.',
    className: 'bg-gradient-to-tr from-rose-400 via-orange-400 to-teal-400',
  },
  {
    id: 'berry-smoothie',
    name: 'Berry Smoothie',
    description: 'Delicious raspberry, blueberry, and strawberry tones.',
    className: 'bg-gradient-to-br from-rose-400 via-purple-500 to-indigo-500',
  },
  {
    id: 'fire-and-ice',
    name: 'Fire & Ice',
    description: 'A dramatic clash of bright red-orange and cyan-blue.',
    className: 'bg-gradient-to-r from-red-500 via-rose-500 to-cyan-400',
  },
  {
    id: 'prismatic',
    name: 'Prismatic',
    description: 'A full-spectrum rainbow gradient.',
    className: 'bg-gradient-to-r from-red-500 via-yellow-400 via-green-400 via-blue-500 to-purple-500',
  },
  {
    id: 'toxic-glow',
    name: 'Toxic Glow',
    description: 'High-contrast neon green and dark purple.',
    className: 'bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-lime-400 via-green-500 to-purple-800',
  },
  {
    id: 'summer-vibes',
    name: 'Summer Vibes',
    description: 'Warm, bright yellow, orange, and hot pink.',
    className: 'bg-gradient-to-bl from-yellow-300 via-orange-400 to-pink-500',
  },
  {
    id: 'vivid-dream',
    name: 'Vivid Dream',
    description: 'Super saturated multi-color mesh.',
    className: 'bg-gradient-to-tr from-blue-500 via-pink-500 to-yellow-400',
  },
  {
    id: 'crimson-tide',
    name: 'Crimson Tide',
    description: 'Intense, bright reds and deep crimsons.',
    className: 'bg-gradient-to-b from-red-500 via-red-600 to-rose-900',
  },
];
