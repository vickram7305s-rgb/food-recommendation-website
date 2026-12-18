import React, { useState } from 'react';
import { FileText, Filter, Search, Zap, Check } from 'lucide-react';

export default function MenuAIPage() {
  const [maxPrice, setMaxPrice] = useState(400);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const scanMenu = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/food-brain/menu-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ maxPrice })
      });
      const json = await res.json();
      if (json.success) setResult(json.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-8 rounded-3xl shadow-xl mb-8">
        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          AI Menu Intelligence 4.0
        </span>
        <h1 className="text-3xl font-black">Scan & Filter Restaurant Menus</h1>
        <p className="text-emerald-100 text-sm mt-1">Upload or type menu text to filter by budget, allergens, spice levels, and dietary rules.</p>
      </div>

      {/* Control Box */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="w-full md:w-1/2">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Max Budget Filter (₹)</label>
          <input
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>
        <button
          onClick={scanMenu}
          disabled={loading}
          className="w-full md:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow transition-colors active:scale-95 disabled:opacity-50"
        >
          {loading ? 'Analyzing Menu...' : 'Analyze Menu'}
        </button>
      </div>

      {result && (
        <div className="space-y-6">
          <div className="bg-emerald-50 dark:bg-emerald-950/40 p-4 rounded-xl border border-emerald-200 dark:border-emerald-800 text-sm text-slate-800 dark:text-slate-200 font-medium">
            💡 {result.aiInsight}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {result.filteredUnderBudget.map((item) => (
              <div key={item.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase text-emerald-600">{item.category}</span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{item.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Spice: {item.spice} • Allergens: {item.allergens.join(', ') || 'None'}</p>
                </div>
                <span className="text-lg font-black text-slate-900 dark:text-white">₹{item.price}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
