import React, { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, PieChart, Check } from 'lucide-react';

export default function FoodBudgetPage() {
  const [budget, setBudget] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/food-brain/budget')
      .then(res => res.json())
      .then(json => {
        if (json.success) setBudget(json.data);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white p-8 rounded-3xl shadow-xl mb-8">
        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          Food Budget Intelligence 4.0
        </span>
        <h1 className="text-3xl font-black">Spending & Budget Optimizer</h1>
        <p className="text-emerald-100 text-sm mt-1">Tracks daily/weekly food spending without judgment and provides constructive optimization tips.</p>
      </div>

      {loading ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-slate-500 font-medium">Calculating budget metrics...</p>
        </div>
      ) : budget ? (
        <div className="space-y-6">
          <div className="bg-emerald-50 dark:bg-emerald-950/40 p-5 rounded-2xl border border-emerald-200 dark:border-emerald-800 text-xs text-slate-800 dark:text-slate-200 font-medium">
            💡 {budget.insight}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
              <span className="text-xs font-bold uppercase text-slate-400">Daily Budget Status</span>
              <div className="text-3xl font-black text-slate-900 dark:text-white mt-1">₹{budget.dailySpent} / ₹{budget.dailyBudget}</div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-3 mt-3 overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${Math.min(100, (budget.dailySpent / budget.dailyBudget) * 100)}%` }}></div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
              <span className="text-xs font-bold uppercase text-slate-400">Weekly Budget Status</span>
              <div className="text-3xl font-black text-slate-900 dark:text-white mt-1">₹{budget.weeklySpent} / ₹{budget.weeklyBudget}</div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-3 mt-3 overflow-hidden">
                <div className="bg-cyan-500 h-full rounded-full" style={{ width: `${Math.min(100, (budget.weeklySpent / budget.weeklyBudget) * 100)}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
