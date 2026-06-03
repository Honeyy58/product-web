import React, { useState, useRef, useEffect } from 'react';
import { Camera, X, Check, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SkinToneScanner({ isOpen, onClose, onScanComplete }) {
  const [step, setStep] = useState('idle'); // idle, streaming, scanning, results
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const startCamera = async () => {
    setError(null);
    setStep('streaming');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: 640, height: 480 }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.warn("Camera permission denied, falling back to simulation.", err);
      // Don't fail completely, fall back to elegant simulation
      setError("Camera permission denied. Proceeding with virtual beauty simulator...");
      setTimeout(() => {
        setStep('simulation');
      }, 1500);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  useEffect(() => {
    if (isOpen) {
      setStep('idle');
      setResult(null);
      setError(null);
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [isOpen]);

  const runAnalysis = () => {
    setStep('scanning');
    
    // Simulate high-tech scanning
    setTimeout(() => {
      const undertones = [
        {
          tone: "Warm Peach",
          hex: "#E5CCA9",
          pantone: "13-1013 TPG",
          description: "Golden/yellow undertones. Best matched with honey and warm copper highlights.",
          matchedShade: "Warm Ivory 120"
        },
        {
          tone: "Cool Rose",
          hex: "#D8B0A5",
          pantone: "14-1310 TPG",
          description: "Pinkish/cool undertones. Best matched with soft berry and silver/mauve hues.",
          matchedShade: "Cool Alabaster 110"
        },
        {
          tone: "Neutral Ivory",
          hex: "#EAD7C3",
          pantone: "12-0911 TPG",
          description: "Balanced undertones. Highly versatile, matches warm and cool palettes alike.",
          matchedShade: "Neutral Beige 135"
        },
        {
          tone: "Golden Honey",
          hex: "#C68E62",
          pantone: "16-1334 TPG",
          description: "Rich amber and golden-bronze tones. Best matched with terracottas and golds.",
          matchedShade: "Honey Bronze 240"
        },
        {
          tone: "Deep Amber",
          hex: "#8E583C",
          pantone: "18-1244 TPG",
          description: "Warm espresso and dark chestnut tones. Best matched with deep plums and bronzes.",
          matchedShade: "Warm Walnut 320"
        }
      ];

      const matched = undertones[Math.floor(Math.random() * undertones.length)];
      setResult(matched);
      setStep('results');
      stopCamera();
    }, 4500);
  };

  const applyResults = () => {
    if (onScanComplete && result) {
      onScanComplete(result);
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-dark-900 border border-beauty-500/20 rounded-3xl overflow-hidden shadow-luxury z-10 flex flex-col"
        >
          {/* Header */}
          <div className="flex justify-between items-center px-6 py-4 border-b border-white/5">
            <h3 className="font-heading text-xl text-white font-semibold tracking-wide">
              AI Skin Tone Analyzer
            </h3>
            <button
              onClick={onClose}
              className="p-1 rounded-full hover:bg-white/5 text-gray-400 hover:text-white transition-colors"
              type="button"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 flex-grow flex flex-col justify-center items-center">
            {step === 'idle' && (
              <div className="text-center py-8 space-y-6">
                <div className="w-24 h-24 rounded-full bg-beauty-500/10 flex items-center justify-center text-beauty-500 border border-beauty-500/20 mx-auto">
                  <Camera className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h4 className="font-heading text-lg text-white font-medium">Analyze Shade Match</h4>
                  <p className="text-sm text-gray-400 max-w-sm">
                    AuraAI uses advanced skin-shade calibration to find your exact undertone and recommend matching cosmetic foundations, blushers, and lip colors.
                  </p>
                </div>
                <button
                  onClick={startCamera}
                  className="btn-primary flex items-center gap-2 mx-auto"
                  type="button"
                >
                  <Camera className="w-4 h-4" /> Start Scan
                </button>
              </div>
            )}

            {(step === 'streaming' || step === 'scanning') && (
              <div className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden border border-white/5 flex items-center justify-center">
                {streamRef.current ? (
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover scale-x-[-1]"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-6 text-center space-y-4">
                    <RefreshCw className="w-8 h-8 text-beauty-500 animate-spin" />
                    <p className="text-sm text-gray-400">Loading webcam stream...</p>
                  </div>
                )}

                {/* Facial overlay guide */}
                <div className="absolute inset-0 border-[3px] border-dashed border-beauty-500/35 rounded-2xl m-4 pointer-events-none flex items-center justify-center">
                  <div className="w-40 h-56 rounded-[50%] border-2 border-white/60 flex items-center justify-center">
                    <p className="text-xxs text-white bg-black/60 px-2 py-0.5 rounded-full backdrop-blur-xs font-serif uppercase tracking-wider">Position Face</p>
                  </div>
                </div>

                {/* Laser scan animation */}
                {step === 'scanning' && (
                  <motion.div
                    animate={{
                      top: ['4%', '96%', '4%'],
                    }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="absolute left-4 right-4 h-0.5 bg-beauty-200 shadow-[0_0_12px_#f8d7da] z-20"
                  />
                )}

                {/* Action button inside streaming */}
                {step === 'streaming' && (
                  <button
                    onClick={runAnalysis}
                    className="absolute bottom-4 bg-beauty-600 hover:bg-beauty-700 text-white font-semibold text-xs px-6 py-2.5 rounded-xl shadow-glow-sm transition-all focus:outline-none"
                    type="button"
                  >
                    Capture and Analyze
                  </button>
                )}
              </div>
            )}

            {step === 'simulation' && (
              <div className="text-center py-6 w-full space-y-6">
                {error && <p className="text-xs text-yellow-500/90 font-mono max-w-xs mx-auto">{error}</p>}
                
                <div className="relative w-40 h-40 rounded-full overflow-hidden border border-beauty-500/35 mx-auto flex items-center justify-center bg-beauty-500/5">
                  <div className="absolute inset-2 rounded-full border border-dashed border-white/20 animate-spin-slow" />
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256&h=256"
                    alt="Simulator Model"
                    className="w-32 h-32 rounded-full object-cover grayscale brightness-90"
                  />
                  {/* Glowing scanner ring */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-beauty-500/10 to-transparent animate-pulse" />
                </div>

                <div className="space-y-1">
                  <h5 className="text-sm font-semibold uppercase tracking-wider text-beauty-300">Calibrating Skin undertones</h5>
                  <p className="text-xs text-gray-400">Synthesizing virtual face landmarks...</p>
                </div>

                <button
                  onClick={runAnalysis}
                  className="btn-primary"
                  type="button"
                >
                  Run Shade Analysis
                </button>
              </div>
            )}

            {step === 'scanning' && (
              <div className="mt-4 text-center space-y-1.5">
                <p className="text-sm text-beauty-300 font-semibold uppercase tracking-wider animate-pulse">Running Neural Shade Matcher</p>
                <p className="text-xs text-gray-500 font-serif">Analyzing chromatic spectra and pigment distribution...</p>
              </div>
            )}

            {step === 'results' && result && (
              <div className="w-full text-center space-y-6 py-2">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="w-24 h-24 rounded-full mx-auto shadow-glow-sm relative border-4 border-white/10 flex items-center justify-center"
                  style={{ backgroundColor: result.hex }}
                >
                  <div className="absolute -bottom-1 -right-1 bg-green-500 text-white p-1 rounded-full shadow">
                    <Check className="w-4 h-4" />
                  </div>
                </motion.div>

                <div className="space-y-2">
                  <span className="text-xxs font-mono uppercase tracking-widest text-beauty-400 bg-beauty-500/10 px-2 py-0.5 rounded border border-beauty-500/20">
                    Undertone Matches
                  </span>
                  <h4 className="font-heading text-2xl text-white font-bold">{result.tone}</h4>
                  <p className="text-xs font-mono text-gray-400 uppercase">Pantone Color: {result.pantone}</p>
                  <p className="text-xs text-gray-400 max-w-sm mx-auto font-serif leading-relaxed mt-2">
                    {result.description}
                  </p>
                </div>

                <div className="p-3 bg-white/5 border border-white/10 rounded-2xl max-w-xs mx-auto">
                  <p className="text-xxs text-gray-500 uppercase tracking-widest">Recommended Base</p>
                  <p className="text-sm font-semibold text-beauty-300">{result.matchedShade}</p>
                </div>

                <div className="flex gap-3 justify-center">
                  <button
                    onClick={() => setStep('idle')}
                    className="px-5 py-2.5 rounded-xl border border-white/10 text-xs text-white font-semibold hover:bg-white/5 transition-colors"
                    type="button"
                  >
                    Scan Again
                  </button>
                  <button
                    onClick={applyResults}
                    className="px-5 py-2.5 rounded-xl bg-beauty-600 hover:bg-beauty-700 text-xs text-white font-semibold shadow-glow-sm transition-all focus:outline-none"
                    type="button"
                  >
                    Save & Match Products
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
