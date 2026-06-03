import React from 'react';
import { MessageSquare, Heart, User, Settings, LogOut, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Sidebar({ activeTab, onTabChange, onLogout, user }) {
  const menuItems = [
    { id: 'chat', label: 'AI Consultation', icon: MessageSquare },
    { id: 'products', label: 'Match Finder', icon: Sparkles },
    { id: 'profile', label: 'Beauty Profile', icon: User },
    { id: 'settings', label: 'Preferences', icon: Settings },
  ];

  return (
    <div className="h-full flex flex-col justify-between bg-dark-900 border-r border-white/5 py-6 px-4">
      {/* Brand */}
      <div className="space-y-6">
        <div className="flex items-center gap-2 px-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-beauty-600 to-beauty-400 flex items-center justify-center text-white shadow-glow-sm">
            <Sparkles className="w-4.5 h-4.5" />
          </div>
          <div>
            <h1 className="font-heading text-lg text-white font-bold tracking-wider leading-none">AURA AI</h1>
            <span className="text-xxs text-beauty-400 tracking-widest font-mono uppercase">Beauty Advisor</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all duration-200 group focus:outline-none ${
                  isActive
                    ? 'bg-beauty-600/15 border border-beauty-500/25 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
                type="button"
              >
                <Icon
                  className={`w-4.5 h-4.5 transition-colors ${
                    isActive ? 'text-beauty-400' : 'text-gray-500 group-hover:text-gray-300'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Profile summary */}
      <div className="space-y-4 pt-4 border-t border-white/5">
        <div className="flex items-center gap-2 px-2.5">
          <div className="w-8 h-8 rounded-full overflow-hidden bg-beauty-500/10 flex items-center justify-center border border-white/10 text-white">
            {user.profilePic ? (
              <img src={user.profilePic} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <User className="w-4.5 h-4.5 text-beauty-400" />
            )}
          </div>
          <div className="min-w-0 flex-grow">
            <p className="text-xs text-white font-medium truncate">{user.name || 'Giselle Bennett'}</p>
            <p className="text-xxs text-gray-500 truncate font-mono">{user.email || 'user@example.com'}</p>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2 text-xxs font-semibold text-gray-500 hover:text-red-400 hover:bg-red-500/5 border border-transparent rounded-xl transition-all focus:outline-none"
          type="button"
        >
          <LogOut className="w-4.5 h-4.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
}
