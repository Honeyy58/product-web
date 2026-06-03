import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Eye, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import LoginForm from '../components/LoginForm';

export default function Login({ onLogin }) {
  const navigate = useNavigate();

  const handleLoginSubmit = (credentials) => {
    // Perform login operations
    onLogin(credentials);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex bg-dark-950 text-gray-100 relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 -left-1/4 w-96 h-96 rounded-full bg-beauty-500/10 filter blur-3xl" />
      <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 rounded-full bg-gold-700/10 filter blur-3xl" />

      {/* Split Left: Form */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 z-10"
      >
        <div className="w-full max-w-md bg-white/[0.02] border border-white/5 backdrop-blur-md rounded-3xl p-8 shadow-luxury">
          {/* Logo on top for small devices */}
          <div className="lg:hidden flex items-center gap-2 mb-6 justify-center">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-beauty-600 to-beauty-400 flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <h1 className="font-heading text-lg text-white font-bold tracking-wider">AURA AI</h1>
          </div>

          <LoginForm
            onSubmit={handleLoginSubmit}
            onToggleMode={() => navigate('/register')}
          />
        </div>
      </motion.div>

      {/* Split Right: Hero Section */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-[#121212] overflow-hidden border-l border-white/5 flex-col justify-between p-12">
        {/* Subtle noise background */}
        <div className="absolute inset-0 noise-overlay opacity-30" />
        
        {/* Glowing gradients */}
        <div className="absolute inset-0 bg-gradient-to-br from-beauty-950/20 via-beauty-900/10 to-gold-900/10" />

        {/* Top brand indicator */}
        <div className="flex items-center gap-2 z-10">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-beauty-600 to-beauty-400 flex items-center justify-center text-white">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-heading text-xl text-white font-bold tracking-wider">AURA AI</h1>
            <p className="text-xxs text-beauty-400 font-mono tracking-widest uppercase">Personal Beauty Tech</p>
          </div>
        </div>

        {/* Center: Interactive cards showcase */}
        <div className="relative flex items-center justify-center py-12">
          {/* Main Visual */}
          <motion.div
            animate={{
              y: [0, -15, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-72 h-80 rounded-3xl overflow-hidden relative border border-white/10 shadow-luxury group"
          >
            <img
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=512"
              alt="High-end beauty makeup"
              className="w-full h-full object-cover grayscale-[20%] group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            
            <div className="absolute bottom-6 left-6 right-6 space-y-1.5">
              <span className="text-xxs font-mono uppercase tracking-widest text-beauty-300 bg-beauty-500/10 px-2 py-0.5 rounded border border-beauty-500/20">
                Visual Intelligence
              </span>
              <h3 className="font-heading text-xl text-white font-semibold">Perfect Shade Matching</h3>
              <p className="text-xxs text-gray-400 font-serif">
                Using visual spectrum neural networks to calibrate undertones within 99.8% precision.
              </p>
            </div>
          </motion.div>

          {/* Floating Card: Match Score */}
          <motion.div
            animate={{
              y: [0, 10, 0],
              x: [0, -5, 0],
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.5,
            }}
            className="absolute top-1/3 -left-12 glass border border-white/10 p-4 rounded-2xl shadow-luxury max-w-[170px]"
          >
            <div className="flex items-center gap-2 mb-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
              <span className="text-xxs font-semibold uppercase text-beauty-300">Shade Found</span>
            </div>
            <p className="text-sm font-bold text-white font-heading">Neutral Ivory 135</p>
            <p className="text-xxs text-gray-400 mt-1">98.2% Match score for Velvet Finish</p>
          </motion.div>

          {/* Floating Card: Recommendation */}
          <motion.div
            animate={{
              y: [0, -10, 0],
              x: [0, 5, 0],
            }}
            transition={{
              duration: 4.8,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1,
            }}
            className="absolute bottom-1/4 -right-12 glass border border-white/10 p-4 rounded-2xl shadow-luxury max-w-[175px]"
          >
            <div className="flex items-center gap-1.5 text-xxs text-gold-700 font-semibold mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Recommended</span>
            </div>
            <p className="text-xxs font-semibold text-white">Silk Velvet Foundation</p>
            <p className="text-xxxs text-gray-500 font-mono">CHANEL • $65.00</p>
          </motion.div>
        </div>

        {/* Bottom tagline */}
        <div className="z-10 space-y-1.5">
          <p className="text-lg text-white font-heading font-medium leading-snug">
            "Beauty is calibrated, not standardized."
          </p>
          <p className="text-xxs text-gray-500 font-serif leading-relaxed max-w-sm">
            Experience our personal cosmetic concierge fueled by real-time skin tint indexing and deep beauty recommendation charts.
          </p>
        </div>
      </div>
    </div>
  );
}
