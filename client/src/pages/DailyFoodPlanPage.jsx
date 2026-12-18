import React, { useState, useEffect } from 'react';
import { Calendar, Clock, DollarSign, Zap, Check, RotateCw, ShoppingCart, ThumbsUp, Share2 } from 'lucide-react';

export default function DailyFoodPlanPage() {
  const [budget, setBudget] = useState(500);
  const [cuisine, setCuisine] = useState('Indian');
  const [dietary, setDietary] = useState('both');
  const [spice, setSpice] = useState('medium');
  const [loading, setLoading] = useState(false);
  const [planData, setPlanData] = useState(null);

  const fetchPlan = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/food-brain/daily-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ budget, cuisine, dietary, spice })
      });
      const json = await res.json();
      if (json.success) {
        setPlanData(json.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlan();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 text-white p-8 rounded-3xl shadow-2xl mb-8 relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-15 text-[180px] font-black leading-none select-none pointer-events-none">
          DAY
        </div>
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
            <Zap className="animate-pulse" /> AI Daily Food Planner 4.0
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
            Optimize My Complete Day's Meals
          </h1>
          <p className="text-amber-100 text-sm md:text-base leading-relaxed">
            The AI Food Brain evaluates your budget, dietary rules, and time constraints to generate a perfectly balanced 5-meal daily schedule.
          </p>
        </div>
      </div>

      {/* Control Panel */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm mb-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Target Budget (₹)</label>
          <input
            type="number"
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium focus:ring-2 focus:ring-orange-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Preferred Cuisine</label>
          <select
            value={cuisine}
            onChange={(e) => setCuisine(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium focus:ring-2 focus:ring-orange-500 outline-none"
          >
            <option value="Indian">Indian</option>
            <option value="South Indian">South Indian</option>
            <option value="Chinese">Chinese</option>
            <option value="Italian">Italian</option>
            <option value="Healthy">Healthy & Clean</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Spice Level</label>
          <select
            value={spice}
            onChange={(e) => setSpice(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium focus:ring-2 focus:ring-orange-500 outline-none"
          >
            <option value="low">Mild / Low Spice</option>
            <option value="medium">Medium Spice</option>
            <option value="high">High Spice 🌶️</option>
          </select>
        </div>
        <div className="flex items-end">
          <button
            onClick={fetchPlan}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl shadow-lg transition-all active:scale-95 disabled:opacity-50"
          >
            <RotateCw className={loading ? 'animate-spin' : ''} /> Optimize My Day
          </button>
        </div>
      </div>

      {/* Plan Results */}
      {loading ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <RotateCw className="animate-spin text-4xl text-orange-600 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">Food Brain 4.0 is optimizing your day's meals...</p>
        </div>
      ) : planData ? (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800 rounded-2xl p-5">
              <div className="text-xs font-bold text-orange-600 dark:text-orange-400 uppercase tracking-wider mb-1">Total Estimated Cost</div>
              <div className="text-2xl font-black text-slate-900 dark:text-white">₹{planData.summary.totalCost}</div>
              <div className="text-xs text-slate-500 mt-1">Fits target ₹{planData.summary.targetBudget} budget ceiling</div>
            </div>
            <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-5">
              <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-1">Calorie Balance</div>
              <div className="text-2xl font-black text-slate-900 dark:text-white">{planData.summary.totalCalories} kcal</div>
              <div className="text-xs text-slate-500 mt-1">Distributed across 5 energy meals</div>
            </div>
            <div className="bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 rounded-2xl p-5">
              <div className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider mb-1">AI Explanation</div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{planData.explanation}</p>
            </div>
          </div>

          {/* Meals Timeline */}
          <div className="space-y-4">
            {Object.entries(planData.plan).map(([slotKey, item]) => (
              <div key={slotKey} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-orange-500 transition-colors shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center text-xl font-bold uppercase">
                    {slotKey.charAt(0)}
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                      {slotKey.replace('_', ' ')}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{item.name}</h3>
                    <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                      <span>🔥 {item.calories} kcal</span>
                      <span>•</span>
                      <span>🍛 {item.cuisine}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-3 md:pt-0 border-slate-100 dark:border-slate-800">
                  <span className="text-lg font-extrabold text-slate-900 dark:text-white">₹{item.cost}</span>
                  <button className="px-4 py-2 bg-slate-100 hover:bg-orange-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs rounded-xl transition-colors">
                    Order / Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
