import React, { useState } from 'react';
import { Heart, Star, ShoppingBag, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductCard({ product, onAddToWishlist, onBuyNow }) {
  const [isWishlisted, setIsWishlisted] = useState(product.isWishlisted || false);

  const toggleWishlist = (e) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
    if (onAddToWishlist) {
      onAddToWishlist(product, !isWishlisted);
    }
  };

  // Generate mock stars
  const renderStars = (rating) => {
    const stars = [];
    const floor = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          className={`w-3 h-3 ${
            i <= floor
              ? 'text-gold-700 fill-current'
              : i - 0.5 <= rating
              ? 'text-gold-700 fill-current opacity-70'
              : 'text-gray-600'
          }`}
        />
      );
    }
    return stars;
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="group relative bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col justify-between hover:border-beauty-500/30 hover:shadow-card-hover transition-all duration-300 overflow-hidden"
    >
      {/* AI Match Badge */}
      {product.matchScore && (
        <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xxs font-medium bg-beauty-600/90 text-white shadow-glow-sm">
          <Sparkles className="w-3 h-3" />
          <span>{product.matchScore}% Match</span>
        </div>
      )}

      {/* Wishlist toggle */}
      <button
        onClick={toggleWishlist}
        className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-md transition-all duration-300 border focus:outline-none ${
          isWishlisted
            ? 'bg-red-500/10 border-red-500/30 text-red-500'
            : 'bg-black/40 border-white/5 text-gray-400 hover:text-white hover:scale-105'
        }`}
        type="button"
      >
        <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
      </button>

      {/* Product Image */}
      <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-gradient-to-tr from-beauty-950/20 via-beauty-900/10 to-beauty-500/5 mb-4 flex items-center justify-center">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=256';
            }}
          />
        ) : (
          <div className="flex flex-col items-center text-gray-500">
            <span className="text-4xl">💄</span>
          </div>
        )}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="text-xxs uppercase tracking-widest text-white border border-white/30 px-3 py-1.5 rounded-lg bg-black/40 backdrop-blur-xs font-semibold">
            Quick View
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="flex-grow space-y-1.5">
        <div className="flex justify-between items-start">
          <span className="text-xxs uppercase tracking-wider text-beauty-400 font-semibold">
            {product.brand}
          </span>
          {product.category && (
            <span className="text-xxs text-gray-500 bg-white/5 px-2 py-0.5 rounded">
              {product.category}
            </span>
          )}
        </div>
        <h4 className="font-heading text-sm text-white font-medium line-clamp-1 group-hover:text-beauty-200 transition-colors">
          {product.name}
        </h4>

        {/* Rating */}
        <div className="flex items-center gap-1.5">
          <div className="flex">{renderStars(product.rating || 4.5)}</div>
          <span className="text-xxs text-gray-400">({product.reviews || 24})</span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/5">
        <span className="text-sm font-semibold text-white">${product.price.toFixed(2)}</span>
        <button
          onClick={() => onBuyNow && onBuyNow(product)}
          className="flex items-center gap-1 px-3 py-1.5 bg-beauty-500/10 hover:bg-beauty-600 text-beauty-300 hover:text-white rounded-lg text-xxs font-semibold border border-beauty-500/20 hover:border-transparent transition-all"
          type="button"
        >
          <ShoppingBag className="w-3 h-3" /> Buy Now
        </button>
      </div>
    </motion.div>
  );
}
