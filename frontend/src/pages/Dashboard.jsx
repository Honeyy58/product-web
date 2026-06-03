import React, { useState, useEffect } from 'react';
import { Sparkles, MessageSquare, Plus, Check, Heart, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ChatWindow from '../components/ChatWindow';
import ProductCard from '../components/ProductCard';

export default function Dashboard({ user, setUser, products, onAddToWishlist, onBuyNow, onStartScan }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: `Hello ${user.name || 'Giselle'}! I am Aura, your AI beauty and makeup assistant. \n\nTo give you the most accurate shade matching and product recommendations, I recommend launching a quick skin tone scan or uploading a clear portrait photo. \n\nHow can I help you elevate your beauty routine today?`,
      time: '12:00 PM'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [activeHistory, setActiveHistory] = useState([
    { id: 1, title: 'Summer Glow Consultation', date: 'Today' },
    { id: 2, title: 'Foundation Shade Matching', date: 'Yesterday' },
    { id: 3, title: 'Evening Mauve Lip Routine', date: 'May 28' },
  ]);

  // Dynamic filter for product recommendations in side panel
  const [recommendedProducts, setRecommendedProducts] = useState([]);

  useEffect(() => {
    // Populate recommendations based on user's skin tone or default matching
    let matches = [...products];
    if (user.skinTone) {
      // Re-order or flag matches based on skin tone name matching
      matches = matches.map(p => {
        if (p.category === 'Foundation' || p.category === 'Concealer') {
          return { ...p, matchScore: Math.floor(Math.random() * 8) + 92 }; // high score
        }
        return p;
      });
      // Sort to show highest scores first
      matches.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
    }
    setRecommendedProducts(matches.slice(0, 3));
  }, [user.skinTone, products]);

  const handleSendMessage = (text) => {
    // 1. Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // 2. Simulate AI response
    setTimeout(() => {
      let botResponseText = "";
      const query = text.toLowerCase();

      if (query.includes('foundation') || query.includes('base') || query.includes('skin tint')) {
        botResponseText = `For a dewy, luminous finish on ${user.skinType || 'dry'} skin, I highly recommend the Dior Backstage Face & Body or Chanel Vitalumiere. Based on your ${user.skinTone || 'Neutral Ivory'} undertones, the shade **${user.matchedShade || 'Neutral Beige 135'}** is an excellent matches. \n\nI have pinned these foundations on the recommendations panel for you.`;
      } else if (query.includes('lipstick') || query.includes('lip')) {
        botResponseText = `To match your ${user.skinTone || 'Neutral'} undertones, a dusty rose or warm nude lipstick is perfect. I recommend **Charlotte Tilbury's Matte Revolution in Pillow Talk** or the Laneige Lip Sleeping Mask for night hydration. \n\nCheck out the lips matching options updated in the matching finder tab!`;
      } else if (query.includes('eyeshadow') || query.includes('eye')) {
        botResponseText = `For your eyes, rose gold and warm amber palettes will highlight your natural tones beautifully. Try using satin shimmers across the lids blended with a soft matte clay in the crease.`;
      } else {
        botResponseText = `That is a wonderful question! For ${user.skinType || 'your'} skin, maintaining hydration is key to preventing creasing. Apply a rich hyaluronic primer first, let it absorb for 2 minutes, then sweep foundation outward from the center of the face. \n\nLet me know if you would like me to list specific products matching this routine!`;
      }

      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: botResponseText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 2000);
  };

  const handleImageUpload = (imageSrc) => {
    // 1. Add user image message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: "Uploaded portrait photo for face metrics analysis.",
      image: imageSrc,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // 2. Simulate image scan response
    setTimeout(() => {
      // Pick a random skin tone to match
      const tones = ["Cool Rose", "Warm Peach", "Neutral Ivory", "Golden Honey"];
      const selectedTone = tones[Math.floor(Math.random() * tones.length)];
      
      setUser(prev => ({
        ...prev,
        skinTone: selectedTone,
        skinToneHex: selectedTone === "Cool Rose" ? "#D8B0A5" : selectedTone === "Warm Peach" ? "#E5CCA9" : selectedTone === "Neutral Ivory" ? "#EAD7C3" : "#C68E62",
        pantone: selectedTone === "Cool Rose" ? "14-1310 TPG" : selectedTone === "Warm Peach" ? "13-1013 TPG" : selectedTone === "Neutral Ivory" ? "12-0911 TPG" : "16-1334 TPG",
        matchedShade: selectedTone === "Cool Rose" ? "Cool Alabaster 110" : selectedTone === "Warm Peach" ? "Warm Ivory 120" : selectedTone === "Neutral Ivory" ? "Neutral Beige 135" : "Honey Bronze 240"
      }));

      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: `Image analysis complete! \n\n* **Detected Tone**: ${selectedTone}\n* **Confidence**: 98.4%\n* **Recommended Base**: ${selectedTone === "Cool Rose" ? "Cool Alabaster 110" : selectedTone === "Warm Peach" ? "Warm Ivory 120" : selectedTone === "Neutral Ivory" ? "Neutral Beige 135" : "Honey Bronze 240"}\n\nI have updated your beauty profile parameters and refreshed your product recommendation list. Check out the panel on the right for your matches!`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 4500);
  };

  const handleNewChat = () => {
    setMessages([
      {
        id: Date.now(),
        sender: 'bot',
        text: `New consultation started. Ask me anything, or let me scan your skin shade to customize recommendations!`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-80px)] overflow-hidden">
      {/* Left Area: Chat Dashboard */}
      <div className="flex-grow flex flex-col md:flex-row bg-white/[0.02] border border-white/5 backdrop-blur-md rounded-3xl overflow-hidden shadow-luxury">
        {/* Sub-sidebar: Chat History List */}
        <div className="hidden md:flex flex-col w-64 bg-dark-900/40 border-r border-white/5 py-5 px-4 justify-between">
          <div className="space-y-4">
            <button
              onClick={handleNewChat}
              className="w-full flex items-center justify-center gap-2 py-2 px-4 border border-beauty-500/20 bg-beauty-500/5 hover:bg-beauty-500/10 text-beauty-300 hover:text-white rounded-xl text-xs font-semibold transition-all focus:outline-none"
              type="button"
            >
              <Plus className="w-4 h-4" /> New Consultation
            </button>

            <div className="space-y-2">
              <span className="text-xxs uppercase tracking-wider text-gray-500 font-semibold px-2">History</span>
              <div className="space-y-1">
                {activeHistory.map((item) => (
                  <button
                    key={item.id}
                    className="w-full text-left px-2 py-2 rounded-lg text-xxs text-gray-400 hover:text-white hover:bg-white/5 truncate font-serif transition-colors"
                    type="button"
                  >
                    {item.title}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick status */}
          <div className="p-3 bg-white/5 border border-white/5 rounded-xl text-xxs space-y-1 text-gray-500">
            <div className="flex justify-between">
              <span>Model:</span>
              <span className="text-white font-medium">Aura-Vision v2.5</span>
            </div>
            <div className="flex justify-between">
              <span>Calibrated shade:</span>
              <span className="text-beauty-400 font-semibold">{user.skinTone || 'Not Scanned'}</span>
            </div>
          </div>
        </div>

        {/* Main Chat Flow */}
        <div className="flex-grow h-full flex flex-col justify-between overflow-hidden">
          <ChatWindow
            messages={messages}
            onSendMessage={handleSendMessage}
            onImageUpload={handleImageUpload}
            isTyping={isTyping}
          />
        </div>
      </div>

      {/* Right Area: Product Panel */}
      <div className="w-full lg:w-80 flex flex-col bg-white/[0.02] border border-white/5 backdrop-blur-md rounded-3xl p-5 shadow-luxury justify-between overflow-hidden">
        <div className="space-y-4 flex-grow overflow-y-auto scrollbar-hide pb-4">
          <div className="flex items-center gap-1.5 pb-2 border-b border-white/5">
            <Sparkles className="w-4.5 h-4.5 text-beauty-400 animate-pulse" />
            <h3 className="font-heading text-sm text-white font-semibold tracking-wide">AI Recommendation Match</h3>
          </div>

          <div className="space-y-4">
            {recommendedProducts.length === 0 ? (
              <p className="text-xxs text-gray-500 font-serif italic text-center py-8">
                No matching cosmetics loaded. Calibrate tone to generate.
              </p>
            ) : (
              recommendedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToWishlist={onAddToWishlist}
                  onBuyNow={onBuyNow}
                />
              ))
            )}
          </div>
        </div>

        {/* Tone scan helper widget */}
        {!user.skinTone && (
          <div className="pt-4 border-t border-white/5 space-y-3">
            <div className="p-3 bg-beauty-500/5 border border-beauty-500/10 rounded-2xl text-center space-y-1.5">
              <h4 className="text-xs font-semibold text-white">Find Your Match</h4>
              <p className="text-xxs text-gray-400 font-serif leading-relaxed">
                Scan your undertones now for up to 99.8% foundation matching precision.
              </p>
            </div>
            <button
              onClick={onStartScan}
              className="w-full py-2.5 rounded-xl bg-beauty-600 hover:bg-beauty-700 text-xxs text-white font-semibold shadow-glow-sm hover:shadow-glow-md transition-all focus:outline-none"
              type="button"
            >
              Calibrate undertone
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
