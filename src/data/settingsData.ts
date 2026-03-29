import { Settings, Users, Tv, Wifi, Gamepad2, Grid, Cpu } from 'lucide-react';

export const categories = [
  { id: 'general', label: 'General', icon: Settings },
  { id: 'accounts', label: 'Users and Accounts', icon: Users },
  { id: 'video', label: 'Video and Audio', icon: Tv },
  { id: 'network', label: 'Network', icon: Wifi },
  { id: 'remotes', label: 'Remotes and Devices', icon: Gamepad2 },
  { id: 'apps', label: 'Apps', icon: Grid },
  { id: 'system', label: 'System', icon: Cpu },
];

export const settingsData: Record<string, any[]> = {
  general: [
    { id: 'about', label: 'About', value: '' },
    { id: 'screensaver', label: 'Screen Saver', value: 'Aerial' },
    { id: 'appearance', label: 'Appearance', value: 'Dark' },
    { id: 'accessibility', label: 'Accessibility', value: '' },
    { id: 'privacy', label: 'Privacy', value: '' },
  ],
  accounts: [
    { id: 'default-user', label: 'Default User', value: 'Emiko' },
    { id: 'add-user', label: 'Add New User...', value: '' },
  ],
  video: [
    { id: 'format', label: 'Format', value: '4K HDR' },
    { id: 'match-content', label: 'Match Content', value: 'Range & Frame Rate' },
    { id: 'audio-output', label: 'Audio Output', value: 'TV Speakers' },
  ],
  network: [
    { id: 'wifi', label: 'Wi-Fi', value: 'Home_Network_5G' },
    { id: 'signal', label: 'Signal Strength', value: 'Excellent' },
  ],
  remotes: [
    { id: 'remote', label: 'Remote', value: 'Connected' },
    { id: 'bluetooth', label: 'Bluetooth', value: 'On' },
  ],
  apps: [
    { id: 'auto-update', label: 'Automatically Update Apps', value: 'On' },
  ],
  system: [
    { id: 'software-updates', label: 'Software Updates', value: 'On' },
    { id: 'sleep', label: 'Sleep After', value: '15 minutes' },
    { id: 'restart', label: 'Restart', value: '' },
  ]
};
