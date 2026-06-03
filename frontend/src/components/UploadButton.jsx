import React, { useRef, useState } from 'react';
import { Image, Camera, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function UploadButton({ onUploadComplete }) {
  const fileInputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
        triggerAnalysis(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerAnalysis = (imgSrc) => {
    setIsAnalyzing(true);
    // Simulate image scanning for skin tone & undertones
    setTimeout(() => {
      setIsAnalyzing(false);
      if (onUploadComplete) {
        onUploadComplete(imgSrc);
      }
      setPreviewUrl(null); // clear preview after passing to parent chat stream
    }, 4000);
  };

  const selectFile = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="relative">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
      <button
        onClick={selectFile}
        className="p-3 rounded-full flex items-center justify-center bg-beauty-500/10 hover:bg-beauty-500/20 text-beauty-500 border border-beauty-500/20 hover:scale-105 transition-all duration-300 focus:outline-none"
        title="Upload photo for skin analysis"
        type="button"
      >
        <Image className="w-5 h-5" />
      </button>

      <AnimatePresence>
        {previewUrl && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-16 right-0 w-56 bg-dark-900 border border-beauty-500/20 p-3 rounded-2xl shadow-luxury z-50 text-center"
          >
            <div className="relative overflow-hidden rounded-lg aspect-square mb-2">
              <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
              {isAnalyzing && (
                <motion.div
                  animate={{
                    top: ['0%', '100%', '0%'],
                  }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute left-0 w-full h-0.5 bg-beauty-200 shadow-[0_0_8px_#f8d7da] z-10"
                />
              )}
            </div>
            {isAnalyzing ? (
              <div className="space-y-1">
                <p className="text-xs text-beauty-300 font-semibold uppercase tracking-wider animate-pulse">Analyzing Face...</p>
                <p className="text-xxs text-gray-400">Scanning undertones & shade metrics</p>
              </div>
            ) : (
              <button
                onClick={() => setPreviewUrl(null)}
                className="absolute top-1 right-1 p-1 bg-black/70 rounded-full text-white hover:bg-black"
                type="button"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
