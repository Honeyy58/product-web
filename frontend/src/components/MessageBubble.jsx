import React, { useState } from 'react';
import { User, Copy, Heart, ThumbsUp, Check, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MessageBubble({ message }) {
  const isBot = message.sender === 'bot';
  const [copied, setCopied] = useState(false);
  const [reacted, setReacted] = useState(null); // null, heart, thumb

  const copyText = () => {
    navigator.clipboard.writeText(message.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-3 max-w-[85%] ${isBot ? 'self-start' : 'self-end flex-row-reverse'}`}
    >
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center border ${
        isBot
          ? 'bg-beauty-600 border-beauty-500 text-white'
          : 'bg-white/5 border-white/10 text-beauty-400'
      }`}>
        {isBot ? <span className="text-xs font-serif font-bold">A</span> : <User className="w-4 h-4" />}
      </div>

      {/* Bubble Body */}
      <div className="space-y-1.5">
        <div className={`rounded-2xl p-4 shadow-sm border text-xs leading-relaxed ${
          isBot
            ? 'bg-beauty-600/10 border-beauty-500/25 text-gray-250 font-serif'
            : 'bg-white/5 border-white/10 text-white'
        }`}>
          {/* Text */}
          <p className="whitespace-pre-wrap">{message.text}</p>

          {/* Uploaded image if present */}
          {message.image && (
            <div className="mt-3 relative rounded-xl overflow-hidden max-w-xs border border-white/10 aspect-video">
              <img src={message.image} alt="User facial upload" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-beauty-500/5 backdrop-blur-xs flex items-center justify-center">
                <span className="text-xxs uppercase tracking-wider text-beauty-200 border border-beauty-200/30 bg-black/60 px-2 py-0.5 rounded shadow">
                  Face Scan Complete
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Reactions and Utilities */}
        <div className={`flex items-center gap-2.5 text-xxs text-gray-500 ${isBot ? 'justify-start' : 'justify-end'}`}>
          <span>{message.time || '12:00 PM'}</span>
          
          <button
            onClick={copyText}
            className="hover:text-white transition-colors"
            title="Copy message"
            type="button"
          >
            {copied ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
          </button>

          <button
            onClick={() => setReacted(reacted === 'thumb' ? null : 'thumb')}
            className={`transition-colors ${reacted === 'thumb' ? 'text-beauty-400' : 'hover:text-white'}`}
            type="button"
          >
            <ThumbsUp className="w-3 h-3" />
          </button>

          <button
            onClick={() => setReacted(reacted === 'heart' ? null : 'heart')}
            className={`transition-colors ${reacted === 'heart' ? 'text-red-500' : 'hover:text-white'}`}
            type="button"
          >
            <Heart className={`w-3 h-3 ${reacted === 'heart' ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
