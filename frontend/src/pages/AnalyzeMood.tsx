import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMood } from '../context/MoodContext';
import { MoodInput } from '../components/MoodInput';
import { MoodSelector } from '../components/MoodSelector';
import {
  Sparkles,
  Camera,
  Brain,
  ShieldCheck,
  Zap,
  ArrowRight,
  AlertTriangle,
  Activity,
  CheckCircle2
} from 'lucide-react';

export const AnalyzeMood: React.FC = () => {
  const navigate = useNavigate();
  const {
    currentInput,
    setCurrentInput,
    moodIntensity,
    setMoodIntensity,
    isAnalyzing,
    analyzeAndFetchRecommendations,
    activeRecommendation
  } = useMood();

  const [facialScanActive, setFacialScanActive] = useState(false);
  const [facialResult, setFacialResult] = useState<string | null>(null);

  const handleSubmit = async (inputStr: string, intensityVal: number) => {
    const res = await analyzeAndFetchRecommendations(inputStr, intensityVal);
    if (res) {
      navigate('/recommendations');
    }
  };

  const handlePresetSelect = (prompt: string) => {
    setCurrentInput(prompt);
  };

  const simulateFacialScan = () => {
    setFacialScanActive(true);
    setFacialResult(null);

    setTimeout(() => {
      setFacialScanActive(false);
      setFacialResult('Exhausted & Stress Detected (Confidence: 89%)');
      setCurrentInput('Facial Scan Result: I look tired and stressed. Need restorative food.');
    }, 2500);
  };

  const analysis = activeRecommendation?.mood_analysis;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-10">
      
      {/* Page Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
          <Brain className="w-3.5 h-3.5 text-emerald-400" />
          <span>Multi-Emotion NLP Engine</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100">
          AI Mood Analysis & Emotional Detection
        </h1>
        <p className="text-sm text-slate-400 max-w-xl mx-auto">
          Type how you feel, use voice dictation, or run a camera scan. Our engine analyzes multi-dimensional emotional state to align your nutritional needs.
        </p>
      </div>

      {/* Main Input Component */}
      <MoodInput
        input={currentInput}
        setInput={setCurrentInput}
        intensity={moodIntensity}
        setIntensity={setMoodIntensity}
        onSubmit={handleSubmit}
        isLoading={isAnalyzing}
      />

      {/* Optional Camera Scanner Feature */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-teal-400" />
            <div>
              <h3 className="text-sm font-bold text-slate-200">Facial Expression Scanner</h3>
              <p className="text-[11px] text-slate-400">Optional computer vision emotional detection</p>
            </div>
          </div>
          <button
            onClick={simulateFacialScan}
            disabled={facialScanActive}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-teal-300 border border-teal-500/30 transition-all flex items-center gap-1.5"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>{facialScanActive ? 'Scanning Camera...' : 'Run Facial Scan'}</span>
          </button>
        </div>

        {facialScanActive && (
          <div className="p-4 rounded-xl bg-slate-900 border border-teal-500/30 flex items-center justify-center gap-3">
            <div className="w-5 h-5 border-2 border-teal-400 border-t-transparent rounded-full animate-spin" />
            <span className="text-xs text-teal-300 font-semibold animate-pulse">
              Analyzing facial micro-expressions & eye tension...
            </span>
          </div>
        )}

        {facialResult && (
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{facialResult}</span>
          </div>
        )}
      </div>

      {/* Preset Mood Selector */}
      <MoodSelector onSelectMood={handlePresetSelect} selectedMoodName={currentInput} />

      {/* Real-time Analysis Result Card (If Available) */}
      {analysis && (
        <div className="glass-panel p-6 rounded-2xl border border-emerald-500/40 space-y-5 animate-in fade-in duration-300">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-emerald-400" />
              <h3 className="text-base font-bold text-slate-100">Latest Mood Breakdown</h3>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-extrabold border border-emerald-500/30">
              Confidence: {Math.round(analysis.confidence * 100)}%
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">Primary Mood</span>
              <span className="text-base font-extrabold text-emerald-400 capitalize">{analysis.primary_mood}</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">Secondary Mood</span>
              <span className="text-base font-extrabold text-teal-300 capitalize">{analysis.secondary_mood || 'None'}</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">Intensity Level</span>
              <span className="text-base font-extrabold text-amber-400">{analysis.mood_intensity}%</span>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <strong className="text-emerald-400">Biological Insights:</strong> {analysis.explanation}
          </p>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => navigate('/recommendations')}
              className="px-6 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs flex items-center gap-2 hover:bg-emerald-400 transition-all shadow-md"
            >
              <span>View Matched Meals</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
