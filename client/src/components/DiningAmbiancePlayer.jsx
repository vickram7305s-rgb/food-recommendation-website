import React, { useState, useEffect, useRef } from 'react';
import { Music, Play, Pause, Volume2, VolumeX, Sparkles, Radio, ChevronUp, ChevronDown } from 'lucide-react';

export default function DiningAmbiancePlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activePreset, setActivePreset] = useState('cozy_rain');
  const [volume, setVolume] = useState(0.3);
  const [isExpanded, setIsExpanded] = useState(false);

  const audioCtxRef = useRef(null);
  const gainNodeRef = useRef(null);
  const oscillatorNodeRef = useRef(null);
  const noiseNodeRef = useRef(null);

  const ambiancePresets = {
    cozy_rain: { name: '☕ Cozy Lofi & Rain Drops', freq: 220, type: 'sine', noiseType: 'rain', desc: 'Warm relaxing jazz chords with soft rain' },
    bossa_nova: { name: '🎷 Bossa Nova Bistro', freq: 330, type: 'triangle', noiseType: 'cafe', desc: 'Smooth bistro guitar acoustic harmony' },
    upbeat_sizzle: { name: '🥁 Upbeat Kitchen Sizzle', freq: 440, type: 'sawtooth', noiseType: 'sizzle', desc: 'Energetic pan sizzle & background buzz' },
    zen_stream: { name: '🌿 Zen Garden & Stream', freq: 176, type: 'sine', noiseType: 'stream', desc: 'Calming stream water & soft bamboo chime' }
  };

  const startSynthesizer = () => {
    try {
      if (!audioCtxRef.current) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtxRef.current = new AudioContext();
      }

      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }

      // Stop previous nodes if any
      stopSynthesizer();

      const ctx = audioCtxRef.current;
      const config = ambiancePresets[activePreset];

      // Master Gain
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(volume, ctx.currentTime);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      // Harmonic Oscillator (Ambient Drone / Chords)
      const osc = ctx.createOscillator();
      osc.type = config.type;
      osc.frequency.setValueAtTime(config.freq, ctx.currentTime);

      const oscGain = ctx.createGain();
      oscGain.gain.setValueAtTime(0.15, ctx.currentTime);

      osc.connect(oscGain);
      oscGain.connect(masterGain);
      osc.start();
      oscillatorNodeRef.current = osc;

      // Noise Generator (Rain / Stream / Sizzle simulation)
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'lowpass';
      noiseFilter.frequency.setValueAtTime(800, ctx.currentTime);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.08, ctx.currentTime);

      whiteNoise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(masterGain);
      whiteNoise.start();
      noiseNodeRef.current = whiteNoise;

      setIsPlaying(true);
    } catch (e) {
      console.error('Audio synthesizer error:', e);
    }
  };

  const stopSynthesizer = () => {
    if (oscillatorNodeRef.current) {
      try { oscillatorNodeRef.current.stop(); } catch (e) {}
      oscillatorNodeRef.current = null;
    }
    if (noiseNodeRef.current) {
      try { noiseNodeRef.current.stop(); } catch (e) {}
      noiseNodeRef.current = null;
    }
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopSynthesizer();
    } else {
      startSynthesizer();
    }
  };

  const handleVolumeChange = (newVol) => {
    setVolume(newVol);
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setValueAtTime(newVol, audioCtxRef.current.currentTime);
    }
  };

  const handlePresetSelect = (key) => {
    setActivePreset(key);
    if (isPlaying) {
      stopSynthesizer();
      setTimeout(() => startSynthesizer(), 100);
    }
  };

  useEffect(() => {
    return () => {
      stopSynthesizer();
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-50 animate-bounce-subtle">
      <div className={`glass-panel rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl transition-all duration-300 ${isExpanded ? 'w-80 p-5 space-y-4' : 'px-4 py-3 flex items-center space-x-3'}`}>
        
        {/* Compact Bar View */}
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
            <div className={`w-9 h-9 rounded-2xl flex items-center justify-center text-white shadow-lg transition-transform ${isPlaying ? 'bg-gradient-to-tr from-amber-500 to-orange-500 animate-spin-slow' : 'bg-zinc-800'}`}>
              <Radio className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5 text-[10px] font-black uppercase text-orange-600 dark:text-orange-400">
                <Sparkles className="w-3 h-3" />
                <span>Dining Soundscape</span>
              </div>
              <h4 className="text-xs font-black text-zinc-900 dark:text-white truncate max-w-[140px]">
                {ambiancePresets[activePreset].name.split(' ')[1]} Sound
              </h4>
            </div>
          </div>

          <div className="flex items-center space-x-1">
            <button
              onClick={togglePlay}
              className={`p-2 rounded-xl text-white shadow-md transition ${isPlaying ? 'bg-rose-500 hover:bg-rose-600' : 'bg-orange-500 hover:bg-orange-600'}`}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
            >
              {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Expanded Controls Drawer */}
        {isExpanded && (
          <div className="space-y-4 pt-2 border-t border-zinc-200 dark:border-zinc-800 animate-fadeIn">
            
            {/* Presets List */}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-wider text-zinc-400">
                Select Ambiance Vibe
              </label>
              <div className="space-y-1.5">
                {Object.entries(ambiancePresets).map(([key, preset]) => (
                  <button
                    key={key}
                    onClick={() => handlePresetSelect(key)}
                    className={`w-full text-left p-2.5 rounded-2xl text-xs font-bold transition flex items-center justify-between border ${
                      activePreset === key
                        ? 'bg-orange-500/10 border-orange-500 text-orange-600 dark:text-orange-400'
                        : 'bg-zinc-50 dark:bg-zinc-800/60 border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:border-orange-400'
                    }`}
                  >
                    <span>{preset.name}</span>
                    {activePreset === key && isPlaying && (
                      <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Volume Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-[10px] font-bold text-zinc-500">
                <span className="flex items-center space-x-1">
                  {volume === 0 ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-orange-500" />}
                  <span>Synthesizer Volume</span>
                </span>
                <span>{Math.round(volume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                className="w-full accent-orange-500 cursor-pointer h-1.5 bg-zinc-200 dark:bg-zinc-700 rounded-lg"
              />
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
