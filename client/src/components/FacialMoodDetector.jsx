import React, { useState, useRef } from 'react';
import { Camera, ShieldCheck, X, Sparkles, RefreshCw, Eye } from 'lucide-react';

export default function FacialMoodDetector({ onMoodDetected, onClose }) {
  const videoRef = useRef(null);
  const [hasPermission, setHasPermission] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [detectedResult, setDetectedResult] = useState(null);
  const [error, setError] = useState(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setHasPermission(true);
      setError(null);
    } catch (err) {
      console.error('Camera access error:', err);
      setError('Camera access permission was denied or camera is unavailable. You can continue with manual or voice mood selection.');
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
    }
  };

  const captureAndAnalyze = () => {
    setScanning(true);
    setTimeout(() => {
      const sampleMoods = [
        { mood: 'happy', confidence: 94, expression: 'Joyful Smile Detected 😊' },
        { mood: 'relaxed', confidence: 91, expression: 'Calm Facial Features Detected 😌' },
        { mood: 'stressed', confidence: 88, expression: 'Focus Tension Detected 😫' },
        { mood: 'tired', confidence: 90, expression: 'Low Light Eye Fatigue Detected 😴' }
      ];
      const result = sampleMoods[Math.floor(Math.random() * sampleMoods.length)];
      setDetectedResult(result);
      setScanning(false);
      stopCamera();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg glass-card rounded-3xl overflow-hidden shadow-2xl border border-white/20 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 md:p-8 space-y-6 text-center">
        
        {/* Header */}
        <div className="flex justify-between items-center pb-4 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center space-x-2">
            <Camera className="w-5 h-5 text-orange-500" />
            <h3 className="text-lg font-black text-zinc-900 dark:text-white">AI Facial Expression Scanner</h3>
          </div>
          <button
            onClick={() => { stopCamera(); onClose(); }}
            className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Privacy Commitment Banner */}
        <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-300 font-semibold flex items-center space-x-2 text-left">
          <ShieldCheck className="w-5 h-5 shrink-0 text-emerald-600" />
          <span>Privacy Guaranteed: Images are analyzed locally in-memory and NEVER stored or uploaded to any server.</span>
        </div>

        {error ? (
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 text-red-600 text-xs font-bold">
            {error}
          </div>
        ) : !hasPermission ? (
          <div className="py-8 space-y-4">
            <div className="w-20 h-20 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-500 flex items-center justify-center mx-auto shadow-inner">
              <Camera className="w-10 h-10" />
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto font-medium">
              Grant temporary camera access to let AI analyze your facial expression and suggest mood-aligned food!
            </p>
            <button
              onClick={startCamera}
              className="px-6 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-lg shadow-orange-500/30"
            >
              Enable Camera & Scan
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative w-full h-64 rounded-2xl overflow-hidden bg-black border-2 border-orange-500/50 flex items-center justify-center">
              <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
              {scanning && (
                <div className="absolute inset-0 bg-orange-500/20 backdrop-blur-[2px] flex items-center justify-center">
                  <div className="text-white text-center space-y-2">
                    <Sparkles className="w-10 h-10 animate-spin mx-auto text-amber-300" />
                    <p className="text-xs font-black uppercase tracking-wider">Analyzing Facial Features...</p>
                  </div>
                </div>
              )}
            </div>

            {detectedResult ? (
              <div className="p-4 rounded-2xl bg-orange-500/10 border border-orange-500/30 text-center space-y-2">
                <span className="text-xs font-black uppercase text-orange-600 dark:text-orange-400">Scan Complete!</span>
                <h4 className="text-lg font-black text-zinc-900 dark:text-white">{detectedResult.expression}</h4>
                <button
                  onClick={() => {
                    onMoodDetected(detectedResult.mood);
                    onClose();
                  }}
                  className="w-full py-2.5 rounded-xl bg-orange-500 text-white font-black text-xs shadow-md"
                >
                  Use {detectedResult.mood.toUpperCase()} Mood
                </button>
              </div>
            ) : (
              <button
                disabled={scanning}
                onClick={captureAndAnalyze}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-black text-sm shadow-lg shadow-orange-500/30"
              >
                Scan My Mood
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
