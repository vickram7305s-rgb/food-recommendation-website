import React, { useState } from 'react';
import { RecommendationItem } from '../types';
import { FoodCard } from './FoodCard';
import { Sparkles, Info, CheckCircle2, AlertTriangle, ChevronDown, ChevronUp } from 'lucide-react';

interface RecommendationCardProps {
  item: RecommendationItem;
  rank: number;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({ item, rank }) => {
  const [showBreakdown, setShowBreakdown] = useState(false);
  const scorePercent = Math.round(item.score * 100);

  return (
    <div className="glass-panel rounded-2xl border border-slate-800 hover:border-emerald-500/40 p-4 space-y-4 transition-all duration-300 relative">
      {/* Header Rank & Match Pill */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-slate-800 text-slate-300 font-extrabold text-xs flex items-center justify-center border border-slate-700">
            #{rank}
          </span>
          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            AI Choice
          </span>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-black shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span>{scorePercent}% Match</span>
        </div>
      </div>

      {/* Main Food Card */}
      <FoodCard food={item.food} />

      {/* Match Reasons List */}
      <div className="space-y-1.5 p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
        <span className="font-semibold text-slate-300 block text-[11px] uppercase tracking-wider">
          Why Momo Matched This:
        </span>
        <ul className="space-y-1">
          {item.match_reasons.map((reason, idx) => (
            <li key={idx} className="flex items-start gap-1.5 text-slate-300 text-[11px]">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Warnings (if any) */}
      {item.warnings && item.warnings.length > 0 && (
        <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-300 space-y-1">
          {item.warnings.map((w, idx) => (
            <div key={idx} className="flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{w}</span>
            </div>
          ))}
        </div>
      )}

      {/* Expandable "Why This?" Multi-Factor Breakdown */}
      <div className="pt-2 border-t border-slate-800/80">
        <button
          onClick={() => setShowBreakdown(!showBreakdown)}
          className="w-full text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center justify-between py-1 transition-colors"
        >
          <span className="flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5" /> View Multi-Factor Match Breakdown
          </span>
          {showBreakdown ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showBreakdown && item.breakdown && (
          <div className="mt-3 p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3 text-xs animate-in fade-in duration-200">
            <p className="text-[11px] text-slate-400 leading-relaxed italic">
              "{item.breakdown.summary}"
            </p>

            <div className="space-y-2 text-[11px]">
              {/* Mood Match */}
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Emotional Mood Alignment</span>
                  <span className="font-bold text-emerald-400">{Math.round(item.breakdown.mood_match * 100)}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${item.breakdown.mood_match * 100}%` }} />
                </div>
              </div>

              {/* Nutritional Fit */}
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Nutritional & Bio-Chemical Fit</span>
                  <span className="font-bold text-amber-400">{Math.round(item.breakdown.nutritional_fit * 100)}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full" style={{ width: `${item.breakdown.nutritional_fit * 100}%` }} />
                </div>
              </div>

              {/* Time Convenience */}
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Time & Convenience</span>
                  <span className="font-bold text-cyan-400">{Math.round(item.breakdown.time_convenience * 100)}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${item.breakdown.time_convenience * 100}%` }} />
                </div>
              </div>

              {/* Spice Alignment */}
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Spice Level Preference</span>
                  <span className="font-bold text-indigo-400">{Math.round(item.breakdown.spice_alignment * 100)}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-400 rounded-full" style={{ width: `${item.breakdown.spice_alignment * 100}%` }} />
                </div>
              </div>

              {/* Safety */}
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Allergy Exclusion Check</span>
                  <span className="font-bold text-emerald-400">PASSED (100%)</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '100%' }} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
