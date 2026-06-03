import React from 'react';
import { User, Shield, Compass, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function UserProfileCard({ user, onEditClick, onStartScan }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/5 border border-white/10 rounded-3xl p-6 shadow-luxury overflow-hidden relative"
    >
      {/* Decorative gradient orb */}
      <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-beauty-500/10 filter blur-xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
        {/* Avatar */}
        <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-beauty-500/30 bg-beauty-500/5 flex items-center justify-center">
          {user.profilePic ? (
            <img src={user.profilePic} alt={user.name} className="w-full h-full object-cover" />
          ) : (
            <User className="w-10 h-10 text-beauty-400" />
          )}
        </div>

        {/* User basic info */}
        <div className="text-center sm:text-left flex-grow space-y-1.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="font-heading text-2xl text-white font-semibold">{user.name || 'Anonymous User'}</h3>
            <button
              onClick={onEditClick}
              className="text-xxs font-semibold border border-white/15 px-3 py-1.5 rounded-xl hover:bg-white/5 text-white transition-colors self-center sm:self-auto"
              type="button"
            >
              Edit Profile
            </button>
          </div>
          <p className="text-xs text-gray-400 font-mono">{user.email || 'user@example.com'}</p>
          {user.phone && <p className="text-xs text-gray-500">{user.phone}</p>}
        </div>
      </div>

      {/* Skin Analytics Metrics */}
      <div className="mt-8 grid grid-cols-2 gap-3.5">
        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl flex flex-col justify-between">
          <span className="text-xxs uppercase tracking-widest text-gray-500 flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-beauty-400" /> Skin Type
          </span>
          <p className="text-base font-semibold text-white mt-1.5">
            {user.skinType || 'Not set'}
          </p>
          <span className="text-xxs text-gray-500 mt-1">Hydration-focused matches</span>
        </div>

        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl flex flex-col justify-between">
          <span className="text-xxs uppercase tracking-widest text-gray-500 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-beauty-400" /> Detected Shade
          </span>
          {user.skinTone ? (
            <div className="flex items-center gap-2 mt-1.5">
              <div
                className="w-4 h-4 rounded-full border border-white/20 shadow-sm"
                style={{ backgroundColor: user.skinToneHex || '#EAD7C3' }}
              />
              <p className="text-sm font-semibold text-white">{user.skinTone}</p>
            </div>
          ) : (
            <button
              onClick={onStartScan}
              className="text-left text-xxs font-semibold text-beauty-400 hover:text-beauty-300 underline mt-1.5"
              type="button"
            >
              Run AI Scan
            </button>
          )}
          <span className="text-xxs text-gray-500 mt-1">
            {user.pantone ? `Pantone ${user.pantone}` : 'Calibrate tone match'}
          </span>
        </div>
      </div>

      {/* Preferences Summary */}
      <div className="mt-6 pt-5 border-t border-white/5 space-y-3">
        <div className="flex justify-between items-center text-xs">
          <span className="text-gray-400 flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-beauty-400" /> Preferred Brands
          </span>
          <span className="text-white font-medium">
            {user.favoriteBrands ? user.favoriteBrands.join(', ') : 'Chanel, Fenty, Dior'}
          </span>
        </div>
        <div className="flex justify-between items-center text-xs">
          <span className="text-gray-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-beauty-400" /> Finish preference
          </span>
          <span className="text-white font-medium">{user.finishPreference || 'Dewy / Luminous'}</span>
        </div>
      </div>
    </motion.div>
  );
}
