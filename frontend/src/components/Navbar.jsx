import React from 'react';
import { Menu, Camera, Bell, Sparkles } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ onMenuClick, onStartScan, activeTab }) {
  const getTabTitle = () => {
    switch (activeTab) {
      case 'chat':
        return 'AI Consultation';
      case 'products':
        return 'Shade & Product Matcher';
      case 'profile':
        return 'Personal Beauty Profile';
      case 'settings':
        return 'Preferences & Security';
      default:
        return 'Dashboard';
    }
  };

  return (
    <header className="bg-dark-900 border-b border-white/5 py-4 px-6 flex items-center justify-between">
      {/* Left items */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 rounded-xl border border-white/10 hover:bg-white/5 text-gray-400 hover:text-white transition-colors"
          type="button"
          aria-label="Menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h2 className="font-heading text-lg md:text-xl text-white font-semibold tracking-wide">
            {getTabTitle()}
          </h2>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-3">
        {/* Quick Scan Button */}
        <button
          onClick={onStartScan}
          className="flex items-center gap-1.5 px-4 py-2 bg-beauty-600 hover:bg-beauty-700 text-white rounded-xl text-xs font-semibold shadow-glow-sm hover:shadow-glow-md active:scale-95 transition-all focus:outline-none"
          type="button"
        >
          <Camera className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Skin Tone Scan</span>
        </button>

        {/* Separator */}
        <div className="h-6 w-px bg-white/10" />

        {/* Notifications */}
        <button
          className="p-2.5 rounded-full border border-white/10 bg-white/5 text-gray-400 hover:text-white transition-colors focus:outline-none"
          type="button"
          aria-label="Notifications"
        >
          <Bell className="w-4.5 h-4.5" />
        </button>

        {/* Theme Toggle */}
        <ThemeToggle />
      </div>
    </header>
  );
}
