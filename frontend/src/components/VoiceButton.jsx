import React, { useState } from 'react';
import { Mic, MicOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function VoiceButton({ onVoiceText }) {
  const [isListening, setIsListening] = useState(false);

  const startListening = () => {
    setIsListening(true);
    // Simulate speech-to-text writing a message
    setTimeout(() => {
      setIsListening(false);
      const mockPhrases = [
        "Recommend a matching foundation for dry skin.",
        "What is the best nude lipstick for warm undertones?",
        "Find me a hydrating rose gold blush.",
        "What makeup routine works for oily skin type?"
      ];
      const randomPhrase = mockPhrases[Math.floor(Math.random() * mockPhrases.length)];
      if (onVoiceText) {
        onVoiceText(randomPhrase);
      }
    }, 3500);
  };

  return (
    <div className="relative">
      <button
        onClick={startListening}
        disabled={isListening}
        className={`p-3 rounded-full flex items-center justify-center transition-all duration-300 focus:outline-none ${
          isListening
            ? 'bg-rose-500 text-white shadow-glow-md'
            : 'bg-beauty-500/10 hover:bg-beauty-500/20 text-beauty-500 border border-beauty-500/20 hover:scale-105'
        }`}
        title="Ask voice assistant"
        type="button"
      >
        {isListening ? (
          <Mic className="w-5 h-5 animate-pulse" />
        ) : (
          <Mic className="w-5 h-5" />
        )}
      </button>

      <AnimatePresence>
        {isListening && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute bottom-16 right-0 w-64 bg-dark-900 border border-beauty-500/20 p-4 rounded-2xl shadow-luxury z-50 text-center"
          >
            <p className="text-xs text-beauty-300 font-semibold mb-3 tracking-wider uppercase">Listening to your voice...</p>
            <div className="flex justify-center items-center gap-1.5 h-8">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    height: [8, 24, 8],
                  }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    delay: i * 0.15,
                  }}
                  className="w-1.5 bg-beauty-500 rounded-full"
                />
              ))}
            </div>
            <p className="text-xxs text-gray-400 mt-2 italic font-serif">"Speak now, Aura is listening..."</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
