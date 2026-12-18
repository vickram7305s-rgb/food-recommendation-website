import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Play, Pause, Sun, Moon, Flame, Sparkles, Music, Sliders, CheckCircle2, Heart } from 'lucide-react';

export default function AmbianceSoundscapePage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activePreset, setActivePreset] = useState('jazz');
  const [volume, setVolume] = useState(70);
  const [activeLighting, setActiveLighting] = useState('candlelight');

  const audioContextRef = useRef(null);
  const oscillatorRef = useRef(null);
  const gainNodeRef = useRef(null);
  const noiseNodeRef = useRef(null);

  const soundscapes = [
    {
      id: 'jazz',
      title: 'Rainy Bistro Jazz',
      subtitle: 'Soft sax, gentle rain tapping against window panes, and warm coffee shop chatter.',
      emoji: '🎷',
      frequency: 220, // A3 warm chord tone
      colorGradient: 'from-amber-900/60 via-orange-950/80 to-zinc-950',
      lightingTheme: 'Candlelight Warmth'
    },
    {
      id: 'cyberpunk',
      title: 'Cyberpunk Neon Ramen',
      subtitle: 'Futuristic synth pads, rain dripping off neon signs, ambient Tokyo city hum.',
      emoji: '🌆',
      frequency: 164.81, // E3 deep synth
      colorGradient: 'from-purple-900/60 via-pink-950/80 to-zinc-950',
      lightingTheme: 'Cyber Neon Purple'
    },
    {
      id: 'bossa',
      title: 'Bossa Nova Ocean Grill',
      subtitle: 'Rhythmic acoustic guitars, ocean waves rolling onto warm sandy beaches.',
      emoji: '🏖️',
      frequency: 293.66, // D4 bright chord
      colorGradient: 'from-cyan-900/60 via-blue-950/80 to-zinc-950',
      lightingTheme: 'Ocean Azure Breeze'
    },
    {
      id: 'zen',
      title: 'Zen Bamboo Tea Sanctuary',
      subtitle: 'Minimalist singing bowls, bamboo water fountains, and soothing mountain breeze.',
      emoji: '🎍',
      frequency: 440, // A4 crystal tone
      colorGradient: 'from-emerald-900/60 via-teal-950/80 to-zinc-950',
      lightingTheme: 'Zen Garden Emerald'
    }
  ];

  const lightingPresets = [
    { id: 'candlelight', name: 'Candlelight Romance', bg: 'bg-amber-950/40 border-amber-500/50 text-amber-400' },
    { id: 'cyber', name: 'Cyberpunk Neon', bg: 'bg-fuchsia-950/40 border-fuchsia-500/50 text-fuchsia-400' },
    { id: 'ocean', name: 'Ocean Azure', bg: 'bg-cyan-950/40 border-cyan-500/50 text-cyan-400' },
    { id: 'emerald', name: 'Zen Bamboo', bg: 'bg-emerald-950/40 border-emerald-500/50 text-emerald-400' }
  ];

  const currentSoundscape = soundscapes.find(s => s.id === activePreset);

  // Web Audio Synthesizer for procedural ambient soundscapes
  const startAudioSynth = (freq) => {
    stopAudioSynth();
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;

      const ctx = new AudioContext();
      audioContextRef.current = ctx;

      // Master Gain
      const gainNode = ctx.createGain();
      gainNode.gain.value = (volume / 100) * 0.15; // smooth soft ambient level
      gainNode.connect(ctx.destination);
      gainNodeRef.current = gainNode;

      // Oscillator Tone
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.connect(gainNode);
      osc.start();
      oscillatorRef.current = osc;

      // Soft Rain Noise Generator
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      // Low pass filter for soft rain sound
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, ctx.currentTime);

      const noiseGain = ctx.createGain();
      noiseGain.gain.value = (volume / 100) * 0.05;

      whiteNoise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      whiteNoise.start();
      noiseNodeRef.current = whiteNoise;

      setIsPlaying(true);
    } catch (e) {
      console.warn('Web Audio playback error:', e);
    }
  };

  const stopAudioSynth = () => {
    if (oscillatorRef.current) {
      try { oscillatorRef.current.stop(); } catch (e) {}
      oscillatorRef.current = null;
    }
    if (noiseNodeRef.current) {
      try { noiseNodeRef.current.stop(); } catch (e) {}
      noiseNodeRef.current = null;
    }
    if (audioContextRef.current) {
      try { audioContextRef.current.close(); } catch (e) {}
      audioContextRef.current = null;
    }
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopAudioSynth();
    } else {
      startAudioSynth(currentSoundscape.frequency);
    }
  };

  useEffect(() => {
    if (isPlaying) {
      startAudioSynth(currentSoundscape.frequency);
    }
  }, [activePreset]);

  useEffect(() => {
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = (volume / 100) * 0.15;
    }
  }, [volume]);

  useEffect(() => {
    return () => {
      stopAudioSynth();
    };
  }, []);

  return (
    <div className={`min-h-screen bg-gradient-to-b ${currentSoundscape.colorGradient} text-white py-10 px-4 sm:px-6 lg:px-8 transition-colors duration-700`}>
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-amber-300 font-extrabold text-xs tracking-wider uppercase border border-amber-300/30">
            <Music className="w-4 h-4 text-amber-400 animate-spin" />
            <span>Atmospheric Dining Audio & Lighting v2.0</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight bg-gradient-to-r from-amber-200 via-orange-300 to-rose-300 bg-clip-text text-transparent">
            Mood Dining Ambiance & Soundscapes
          </h1>
          <p className="text-base text-zinc-300 max-w-2xl mx-auto">
            Transform your dining environment with high-definition audio soundscapes, procedural background acoustic loops, and dynamic lighting themes.
          </p>
        </div>

        {/* Audio Equalizer & Main Player Terminal */}
        <div className="p-8 rounded-3xl bg-zinc-900/80 backdrop-blur-xl border border-white/10 shadow-2xl space-y-8">
          
          {/* Top Player Status */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div className="flex items-center space-x-4">
              <span className="text-5xl">{currentSoundscape.emoji}</span>
              <div>
                <h2 className="text-2xl font-black text-white">{currentSoundscape.title}</h2>
                <p className="text-xs text-zinc-400 mt-1 max-w-md">{currentSoundscape.subtitle}</p>
              </div>
            </div>

            {/* Play Pause Button */}
            <button
              onClick={togglePlay}
              className={`w-16 h-16 rounded-full flex items-center justify-center text-white shadow-xl transition-transform hover:scale-105 active:scale-95 ${
                isPlaying
                  ? 'bg-gradient-to-r from-rose-500 to-orange-500 shadow-rose-500/30 ring-4 ring-rose-500/20'
                  : 'bg-gradient-to-r from-amber-500 to-orange-500 shadow-orange-500/30'
              }`}
            >
              {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
            </button>
          </div>

          {/* Equalizer Wave Visualizer Bars */}
          <div className="h-20 flex items-end justify-center space-x-2 px-4 py-2 bg-black/40 rounded-2xl border border-white/5 overflow-hidden">
            {[40, 70, 30, 90, 60, 100, 45, 80, 50, 95, 65, 35, 85, 55, 75, 90, 40, 60].map((h, i) => (
              <div
                key={i}
                style={{
                  height: isPlaying ? `${Math.floor(Math.random() * 80) + 20}%` : '15%',
                  transition: 'height 0.15s ease-in-out'
                }}
                className={`w-3 rounded-t-sm transition-all ${
                  isPlaying ? 'bg-gradient-to-t from-orange-500 via-amber-400 to-rose-400 animate-pulse' : 'bg-zinc-700'
                }`}
              />
            ))}
          </div>

          {/* Volume Control */}
          <div className="flex items-center space-x-4 max-w-md mx-auto p-3 rounded-2xl bg-white/5 border border-white/10">
            {volume === 0 ? <VolumeX className="w-5 h-5 text-zinc-400" /> : <Volume2 className="w-5 h-5 text-amber-400" />}
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <span className="text-xs font-black text-amber-300 shrink-0 w-8">{volume}%</span>
          </div>

        </div>

        {/* Soundscape Selector Grid */}
        <div className="space-y-4">
          <h3 className="text-xl font-black text-white flex items-center space-x-2">
            <Sliders className="w-5 h-5 text-amber-400" />
            <span>Select Dining Audio Theme</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {soundscapes.map((s) => {
              const isSelected = s.id === activePreset;
              return (
                <div
                  key={s.id}
                  onClick={() => setActivePreset(s.id)}
                  className={`p-5 rounded-3xl border transition-all cursor-pointer flex items-center space-x-4 ${
                    isSelected
                      ? 'bg-white/15 border-amber-400 ring-2 ring-amber-400/30 shadow-2xl'
                      : 'bg-zinc-900/60 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <span className="text-4xl">{s.emoji}</span>
                  <div className="flex-1">
                    <h4 className="font-extrabold text-base text-white">{s.title}</h4>
                    <p className="text-xs text-zinc-400 line-clamp-1 mt-0.5">{s.subtitle}</p>
                  </div>
                  {isSelected && <CheckCircle2 className="w-6 h-6 text-amber-400 shrink-0" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Ambiance Lighting Mode Selector */}
        <div className="p-6 rounded-3xl bg-zinc-900/60 backdrop-blur-md border border-white/10 space-y-4">
          <h3 className="text-lg font-black text-white flex items-center space-x-2">
            <Flame className="w-5 h-5 text-amber-400" />
            <span>Smart Room Lighting Theme</span>
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {lightingPresets.map((lp) => (
              <button
                key={lp.id}
                onClick={() => setActiveLighting(lp.id)}
                className={`p-3.5 rounded-2xl border font-extrabold text-xs transition ${
                  activeLighting === lp.id ? lp.bg + ' ring-2' : 'bg-white/5 border-white/10 text-zinc-300 hover:bg-white/10'
                }`}
              >
                {lp.name}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
