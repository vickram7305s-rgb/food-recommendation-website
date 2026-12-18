import React, { useState, useEffect } from 'react';
import { Calendar, Lock, Unlock, RotateCw, ShoppingCart, Check, Layers } from 'lucide-react';

export default function WeeklyFoodPlanPage() {
  const [loading, setLoading] = useState(false);
  const [weeklyData, setWeeklyData] = useState(null);
  const [lockedDays, setLockedDays] = useState({});

  const fetchWeeklyPlan = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/food-brain/weekly-plan');
      const json = await res.json();
      if (json.success) {
        setWeeklyData(json.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeeklyPlan();
  }, []);

  const toggleLock = (day) => {
    setLockedDays(prev => ({ ...prev, [day]: !prev[day] }));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white p-8 rounded-3xl shadow-2xl mb-8 relative overflow-hidden">
        <div className="relative z-10">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
            <Calendar className="w-4 h-4" /> AI Weekly Food Planner 4.0
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-2">7-Day Intelligent Meal Strategy</h1>
          <p className="text-purple-100 text-sm md:text-base max-w-xl">
            Optimizes variety, avoids repetitive dishes, stays within your budget ceiling, and automatically aggregates ingredients into your shopping list.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <RotateCw className="animate-spin text-4xl text-purple-600 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">Generating your 7-day culinary itinerary...</p>
        </div>
      ) : weeklyData ? (
        <div>
          {/* Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 mb-6">
            <div className="flex items-center gap-4 text-sm font-semibold">
              <span className="text-slate-500">Total 7-Day Budget: <strong className="text-slate-900 dark:text-white">₹{weeklyData.totalBudget}</strong></span>
              <span className="text-slate-500">Variety Score: <strong className="text-emerald-600">{weeklyData.nutritionalBalanceScore}/100</strong></span>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={fetchWeeklyPlan} className="px-4 py-2 bg-purple-100 hover:bg-purple-200 text-purple-700 dark:bg-purple-950 dark:text-purple-300 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors">
                <RotateCw className="w-3.5 h-3.5" /> Regenerate Unlocked Days
              </button>
              <a href="/smart-grocery" className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow transition-colors">
                <ShoppingCart className="w-3.5 h-3.5" /> Add All to Grocery List
              </a>
            </div>
          </div>

          {/* 7 Days Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {weeklyData.weeklyPlan.map((dayItem) => {
              const isLocked = lockedDays[dayItem.day];
              return (
                <div key={dayItem.day} className={`bg-white dark:bg-slate-900 border ${isLocked ? 'border-purple-500 ring-2 ring-purple-500/20' : 'border-slate-200 dark:border-slate-800'} rounded-2xl p-5 shadow-sm relative transition-all`}>
                  <div className="flex items-center justify-between mb-3 border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">{dayItem.day}</h3>
                      <span className="text-xs font-semibold text-purple-600 dark:text-purple-400">{dayItem.cuisine} Cuisine</span>
                    </div>
                    <button onClick={() => toggleLock(dayItem.day)} className="p-2 text-slate-400 hover:text-purple-600 transition-colors" title={isLocked ? 'Unlock Day' : 'Lock Day'}>
                      {isLocked ? <Lock className="text-purple-600 text-lg" /> : <Unlock className="text-lg" />}
                    </button>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg"><strong>🥞 Breakfast:</strong> {dayItem.breakfast}</div>
                    <div className="p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg"><strong>🍛 Lunch:</strong> {dayItem.lunch}</div>
                    <div className="p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg"><strong>☕ Evening:</strong> {dayItem.snack}</div>
                    <div className="p-2 bg-slate-50 dark:bg-slate-800/60 rounded-lg"><strong>🌙 Dinner:</strong> {dayItem.dinner}</div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-slate-500">
                    <span>Est. Cost: ₹{dayItem.estimatedCost}</span>
                    <span>{dayItem.calories} kcal</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
