import React from 'react';
import ReactDOM from 'react-dom';
import { X, Activity, Flame, ShieldAlert, Sparkles, HeartPulse, Scale } from 'lucide-react';

export default function NutritionTrackerModal({ food, onClose }) {
  if (!food) return null;

  const calories = food.calories || 380;
  const protein = food.protein_g || 24;
  const carbs = food.carbs_g || 42;
  const fats = food.fats_g || 14;

  const dailyGoalCal = 2000;
  const calPct = Math.min(100, Math.round((calories / dailyGoalCal) * 100));

  const modalContent = (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md glass-card rounded-3xl overflow-hidden shadow-2xl border border-white/20 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex flex-col">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 text-white flex justify-between items-center shadow-md">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-2xl bg-white/20 backdrop-blur-md">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/20">
                FitBite Nutritional DNA
              </span>
              <h3 className="text-xl font-black mt-0.5">{food.name}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6">
          
          {/* Calorie Ring Summary */}
          <div className="p-5 rounded-3xl bg-emerald-500/10 border border-emerald-500/30 flex justify-between items-center">
            <div>
              <span className="text-xs font-black uppercase text-emerald-600 dark:text-emerald-400 tracking-wider">Total Caloric Load</span>
              <div className="text-3xl font-black font-mono text-zinc-900 dark:text-white mt-1 flex items-baseline space-x-1">
                <span>{calories}</span>
                <span className="text-xs font-bold text-zinc-500">kcal</span>
              </div>
              <p className="text-[11px] text-zinc-500 font-semibold mt-1">
                Represents {calPct}% of recommended daily 2,000 kcal goal.
              </p>
            </div>
            <div className="w-14 h-14 rounded-full border-4 border-emerald-500 flex flex-col items-center justify-center font-black text-xs text-emerald-600 dark:text-emerald-400 bg-white dark:bg-zinc-800 shadow-md">
              <Flame className="w-4 h-4 text-emerald-500" />
              <span>{calPct}%</span>
            </div>
          </div>

          {/* Macro Breakdown */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3.5 rounded-2xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
              <span className="text-[10px] font-black uppercase text-rose-500 block">Protein</span>
              <span className="text-lg font-black font-mono text-zinc-900 dark:text-white">{protein}g</span>
              <div className="w-full bg-rose-200 dark:bg-rose-950 h-1.5 rounded-full mt-2 overflow-hidden">
                <div className="bg-rose-500 h-full rounded-full" style={{ width: '65%' }} />
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
              <span className="text-[10px] font-black uppercase text-amber-500 block">Carbs</span>
              <span className="text-lg font-black font-mono text-zinc-900 dark:text-white">{carbs}g</span>
              <div className="w-full bg-amber-200 dark:bg-amber-950 h-1.5 rounded-full mt-2 overflow-hidden">
                <div className="bg-amber-500 h-full rounded-full" style={{ width: '50%' }} />
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
              <span className="text-[10px] font-black uppercase text-sky-500 block">Healthy Fats</span>
              <span className="text-lg font-black font-mono text-zinc-900 dark:text-white">{fats}g</span>
              <div className="w-full bg-sky-200 dark:bg-sky-950 h-1.5 rounded-full mt-2 overflow-hidden">
                <div className="bg-sky-500 h-full rounded-full" style={{ width: '30%' }} />
              </div>
            </div>
          </div>

          {/* Health AI Insight */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-teal-500/10 to-cyan-500/10 border border-teal-500/30 flex items-start space-x-3">
            <HeartPulse className="w-5 h-5 text-teal-500 shrink-0 mt-0.5" />
            <p className="text-xs text-zinc-700 dark:text-zinc-300 font-semibold leading-relaxed">
              High-protein profile helps sustain energy levels and prevent post-meal afternoon slumps. Pair with water for optimal hydration!
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-lg"
          >
            Close Nutrition Breakdown
          </button>
        </div>

      </div>
    </div>
  );

  return ReactDOM.createPortal(modalContent, document.body);
}
