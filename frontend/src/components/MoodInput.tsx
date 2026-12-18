import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Sparkles, Sliders, ArrowRight, Lightbulb } from 'lucide-react';

interface MoodInputProps {
  input: string;
  setInput: (val: string) => void;
  intensity: number;
  setIntensity: (val: number) => void;
  onSubmit: (input: string, intensity: number) => void;
  isLoading: boolean;
}

const SAMPLE_PROMPTS = [
  "I had a stressful day and I want something warm and comforting.",
  "Feeling super energetic after my workout, need high protein!",
  "Exhausted, low energy, but I don't want heavy junk food.",
  "Slightly anxious and sad, looking for sweet & cozy comfort.",
];

export const MoodInput: React.FC<MoodInputProps> = ({
  input,
  setInput,
  intensity,
  setIntensity,
  onSubmit,
  isLoading
}) => {
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);

  useEffect(() => {
    if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
      setSpeechSupported(true);
    }
  }, []);

  const toggleSpeechRecognition = () => {
    if (!speechSupported) return;

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    if (isListening) {
      recognition.stop();
      setIsListening(false);
      return;
    }

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      setIsListening(false);
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  return (
    <div className="glass-panel p-6 rounded-2xl space-y-6 border border-slate-800 shadow-xl relative overflow-hidden">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          Express Your Mood or Current Feeling
        </label>
        {speechSupported && (
          <button
            type="button"
            onClick={toggleSpeechRecognition}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all ${
              isListening
                ? 'bg-rose-500/20 border border-rose-500/40 text-rose-400 animate-pulse'
                : 'bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300'
            }`}
          >
            {isListening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5 text-emerald-400" />}
            <span>{isListening ? 'Listening...' : 'Voice Input'}</span>
          </button>
        )}
      </div>

      {/* Main Textarea */}
      <div className="relative">
        <textarea
          rows={3}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. 'I feel exhausted after a long work shift, slightly stressed, but craving something spicy and hearty...'"
          className="w-full bg-slate-900/90 border border-slate-700/80 rounded-xl p-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all resize-none"
        />
        
        {/* Sample Prompt Chips */}
        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1">
            <Lightbulb className="w-3 h-3 text-amber-400" /> Try:
          </span>
          {SAMPLE_PROMPTS.map((prompt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setInput(prompt)}
              className="text-[11px] px-2.5 py-1 rounded-md bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-emerald-300 border border-slate-800 hover:border-slate-700 transition-colors truncate max-w-[280px]"
            >
              "{prompt}"
            </button>
          ))}
        </div>
      </div>

      {/* Intensity Slider */}
      <div className="pt-2 border-t border-slate-800/80 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-slate-300 flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-emerald-400" /> Mood Intensity Factor
          </span>
          <span className="font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            {intensity}% ({intensity > 70 ? 'High' : intensity > 40 ? 'Moderate' : 'Subtle'})
          </span>
        </div>
        <input
          type="range"
          min="10"
          max="100"
          value={intensity}
          onChange={(e) => setIntensity(Number(e.target.value))}
          className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
        />
        <div className="flex justify-between text-[10px] text-slate-500">
          <span>Mild Cravings (10%)</span>
          <span>Balanced (50%)</span>
          <span>Extreme Emotional Need (100%)</span>
        </div>
      </div>

      {/* Submit Button */}
      <button
        onClick={() => onSubmit(input, intensity)}
        disabled={isLoading || !input.trim()}
        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-extrabold text-sm shadow-lg shadow-emerald-500/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
      >
        {isLoading ? (
          <>
            <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
            <span>Analyzing Emotional NLP & Micro-Nutrients...</span>
          </>
        ) : (
          <>
            <span>Analyze Mood & Discover Food Match</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </div>
  );
};
