import React, { useState, useRef, useEffect } from 'react';
import { Send, ArrowDown, Sparkles } from 'lucide-react';
import MessageBubble from './MessageBubble';
import VoiceButton from './VoiceButton';
import UploadButton from './UploadButton';

export default function ChatWindow({ messages, onSendMessage, onImageUpload, isTyping }) {
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef(null);

  const quickPrompts = [
    { text: "Best foundation for dry skin?", label: "Foundation match" },
    { text: "What lipstick shade matches neutral beige undertone?", label: "Lip shade match" },
    { text: "Suggest a summer night glow makeup routine.", label: "Summer routine" },
    { text: "Help me find a hydrating skin tint.", label: "Hydrating tint" },
  ];

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText.trim());
    setInputText('');
  };

  const handleVoiceText = (text) => {
    setInputText(text);
  };

  // Scroll to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className="h-full flex flex-col justify-between bg-dark-950/20 relative">
      {/* Scrollable messages container */}
      <div className="flex-grow overflow-y-auto p-4 md:p-6 space-y-6 scrollbar-hide">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-beauty-500/10 flex items-center justify-center border border-beauty-500/20 text-beauty-500">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="space-y-1 max-w-sm">
              <h3 className="font-heading text-lg text-white font-medium">Chat with AuraAI</h3>
              <p className="text-xs text-gray-500 font-serif leading-relaxed">
                Ask about makeup shade matching, routine steps, skin tone calibrations, or upload a photo to analyze.
              </p>
            </div>
          </div>
        ) : (
          messages.map((msg, index) => (
            <MessageBubble key={msg.id || index} message={msg} />
          ))
        )}

        {/* Bot Typing Status */}
        {isTyping && (
          <div className="flex gap-3 max-w-[85%] self-start">
            <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center bg-beauty-600 border border-beauty-500 text-white font-serif font-bold text-xs">
              A
            </div>
            <div className="bg-beauty-600/10 border border-beauty-500/25 rounded-2xl p-4 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-beauty-400 animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-2 h-2 rounded-full bg-beauty-400 animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-2 h-2 rounded-full bg-beauty-400 animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input controls footer */}
      <div className="p-4 border-t border-white/5 space-y-4 bg-dark-900/60 backdrop-blur-md">
        {/* Quick starter Prompts - only shown when chat has fewer messages */}
        {messages.length < 3 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {quickPrompts.map((prompt, i) => (
              <button
                key={i}
                onClick={() => onSendMessage(prompt.text)}
                className="flex-shrink-0 px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 text-xxs text-gray-300 hover:text-white hover:border-beauty-500/30 hover:bg-beauty-500/5 transition-all focus:outline-none"
                type="button"
              >
                {prompt.label}
              </button>
            ))}
          </div>
        )}

        <form onSubmit={handleSend} className="flex gap-2">
          {/* Upload and Voice components */}
          <UploadButton onUploadComplete={onImageUpload} />
          <VoiceButton onVoiceText={handleVoiceText} />

          {/* Text Input */}
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type your beauty question here..."
            className="flex-grow bg-white/5 border border-white/10 rounded-full px-5 py-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-beauty-500/60 focus:bg-white/8 transition-all duration-300"
          />

          {/* Send */}
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="p-3 bg-beauty-600 hover:bg-beauty-700 text-white rounded-full flex items-center justify-center shadow-glow-sm hover:shadow-glow-md disabled:opacity-50 disabled:hover:bg-beauty-600 disabled:shadow-none transition-all focus:outline-none"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
