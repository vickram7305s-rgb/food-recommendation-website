import React, { useState, useEffect } from 'react';
import { Check, X, Info, Layers } from 'lucide-react';

export default function CompareRestaurantsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/food-brain/compare-restaurants', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ restaurantIds: [] })
    })
      .then(res => res.json())
      .then(json => {
        if (json.success) setData(json.data);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-8 rounded-3xl shadow-xl mb-8">
        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          Restaurant Comparison AI
        </span>
        <h1 className="text-3xl font-black">Trade-Off Analysis & Comparison</h1>
        <p className="text-purple-100 text-sm mt-1">Explains trade-offs between price, travel distance, menu match, and ambiance.</p>
      </div>

      {loading ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-slate-500 font-medium">Comparing restaurant metrics...</p>
        </div>
      ) : data ? (
        <div className="space-y-6">
          {/* Trade-off summary banner */}
          <div className="bg-purple-50 dark:bg-purple-950/40 p-6 rounded-2xl border border-purple-200 dark:border-purple-800">
            <h3 className="text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300 mb-2">AI Trade-off Explanation</h3>
            <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">{data.tradeOffSummary}</p>
            <p className="text-xs font-semibold text-purple-600 dark:text-purple-400 mt-2">🎯 Recommendation: {data.recommendation}</p>
          </div>

          {/* Comparison Table */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.restaurants.map((r, i) => (
              <div key={r.id || i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold uppercase text-purple-600">Option {String.fromCharCode(65 + i)}</span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{r.name}</h3>
                  <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                    <p><strong>Cuisine:</strong> {r.cuisine}</p>
                    <p><strong>Rating:</strong> ⭐ {r.rating} / 5</p>
                    <p><strong>Avg Spend:</strong> ₹{r.avg_price_num || 300}</p>
                    <p><strong>Distance:</strong> {r.distance_km || 2.5} km</p>
                    <p><strong>Dietary Type:</strong> {r.dietary_type || 'Both'}</p>
                  </div>
                </div>
                <button className="w-full mt-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl shadow transition-colors">
                  Select {r.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
