import React, { useState, useEffect } from 'react';
import { BarChart2, PieChart, TrendingUp } from 'lucide-react';

export default function FoodAnalyticsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/food-brain/analytics')
      .then(res => res.json())
      .then(json => {
        if (json.success) setData(json.data);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8 rounded-3xl shadow-xl mb-8">
        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          Personal Food Analytics 4.0
        </span>
        <h1 className="text-3xl font-black">Food & Dining Analytics Dashboard</h1>
        <p className="text-blue-100 text-sm mt-1">Cuisine distribution, order frequency, spending trends, and mood-food correlations.</p>
      </div>

      {loading ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-slate-500 font-medium">Aggregating analytics data...</p>
        </div>
      ) : data ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
              <span className="text-xs font-bold uppercase text-slate-400">Monthly Spending</span>
              <div className="text-3xl font-black text-slate-900 dark:text-white mt-1">₹{data.monthlySpend}</div>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
              <span className="text-xs font-bold uppercase text-slate-400">Avg Order Value</span>
              <div className="text-3xl font-black text-slate-900 dark:text-white mt-1">₹{data.averageOrderValue}</div>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
              <span className="text-xs font-bold uppercase text-slate-400">Dining Ratio</span>
              <div className="text-lg font-bold text-slate-900 dark:text-white mt-2">{data.diningOutVsCookRatio}</div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Top Cuisines Breakdown</h3>
            <div className="space-y-3">
              {data.topCuisines.map((c, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>{c.cuisine}</span>
                    <span>{c.percentage}%</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden">
                    <div className="bg-indigo-600 h-full rounded-full" style={{ width: `${c.percentage}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
