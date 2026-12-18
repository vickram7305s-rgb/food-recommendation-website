import React, { useState } from 'react';
import { recommendationApi } from '../services/api';
import { RecommendationResponse } from '../types';
import { Cpu, Sparkles, Sliders, Code, Play, CheckCircle2 } from 'lucide-react';

export const AILabPage: React.FC = () => {
  const [testPrompt, setTestPrompt] = useState("I am exhausted after an intense 12-hour work shift, but I want something savory and comforting.");
  const [moodWeight, setMoodWeight] = useState(0.40);
  const [nutritionWeight, setNutritionWeight] = useState(0.25);
  const [timeWeight, setTimeWeight] = useState(0.20);
  const [spiceWeight, setSpiceWeight] = useState(0.15);
  const [isLoading, setIsLoading] = useState(false);
  const [rawResponse, setRawResponse] = useState<RecommendationResponse | null>(null);

  const handleRunInspector = async () => {
    setIsLoading(true);
    try {
      const res = await recommendationApi.getRecommendations(testPrompt, 3);
      setRawResponse(res);
    } catch (err) {
      console.error('AI Lab inspector error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
          <Cpu className="w-3.5 h-3.5 text-emerald-400" />
          <span>Interactive AI Lab & Rule Engine Inspector</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100">
          AI Scoring Engine & Prompt Playground
        </h1>
        <p className="text-sm text-slate-400 max-w-xl mx-auto">
          Inspect raw NLP classification outputs, multi-factor recommendation score matrices, and test real-time prompt parsing.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Col: Controls & Weights */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-6">
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-emerald-400" /> Scoring Weight Parameters
          </h3>

          <div className="space-y-4 text-xs">
            {/* Mood Weight */}
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Emotional Mood Match Weight</span>
                <span className="font-bold text-emerald-400">{(moodWeight * 100).toFixed(0)}%</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="0.8"
                step="0.05"
                value={moodWeight}
                onChange={(e) => setMoodWeight(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
            </div>

            {/* Nutrition Weight */}
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Nutritional & Bio-Chemical Fit Weight</span>
                <span className="font-bold text-amber-400">{(nutritionWeight * 100).toFixed(0)}%</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="0.8"
                step="0.05"
                value={nutritionWeight}
                onChange={(e) => setNutritionWeight(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>

            {/* Time Weight */}
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Preparation Time Convenience Weight</span>
                <span className="font-bold text-cyan-400">{(timeWeight * 100).toFixed(0)}%</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="0.8"
                step="0.05"
                value={timeWeight}
                onChange={(e) => setTimeWeight(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Spice Weight */}
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Spice Level Alignment Weight</span>
                <span className="font-bold text-indigo-400">{(spiceWeight * 100).toFixed(0)}%</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="0.5"
                step="0.05"
                value={spiceWeight}
                onChange={(e) => setSpiceWeight(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-400"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800/80 space-y-2">
            <label className="text-xs font-semibold text-slate-300 block">Test Input Prompt</label>
            <textarea
              rows={3}
              value={testPrompt}
              onChange={(e) => setTestPrompt(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-slate-100 focus:outline-none focus:border-emerald-500 resize-none"
            />
          </div>

          <button
            onClick={handleRunInspector}
            disabled={isLoading || !testPrompt.trim()}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all"
          >
            {isLoading ? (
              <span>Executing FastAPI Pipeline...</span>
            ) : (
              <>
                <Play className="w-4 h-4 fill-slate-950 text-slate-950" />
                <span>Execute & Inspect Raw AI Vector Response</span>
              </>
            )}
          </button>
        </div>

        {/* Right Col: JSON & Payload Inspector */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Code className="w-4 h-4 text-cyan-400" /> FastAPI Response Payload (JSON)
            </h3>
            <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded font-mono border border-emerald-500/20">
              HTTP 200 OK
            </span>
          </div>

          <div className="flex-1 bg-slate-950/90 border border-slate-800 rounded-xl p-4 overflow-auto max-h-[420px] font-mono text-[11px] text-slate-300 leading-relaxed">
            {rawResponse ? (
              <pre>{JSON.stringify(rawResponse, null, 2)}</pre>
            ) : (
              <div className="text-slate-500 italic text-center py-20">
                Click "Execute & Inspect Raw AI Vector Response" to view real-time JSON payloads.
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
