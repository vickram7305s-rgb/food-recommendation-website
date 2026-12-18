import React, { useState, useEffect } from 'react';
import { Gift, RotateCw, Zap } from 'lucide-react';

export default function SurpriseMePage() {
  const [surprise, setSurprise] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchSurprise = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/food-brain/discover');
      const json = await res.json();
      if (json.success) setSurprise(json.data.surpriseOption);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSurprise();
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 text-white p-8 rounded-3xl shadow-xl mb-8 text-center">
        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-3xl mx-auto mb-3">
          🎁
        </div>
        <h1 className="text-3xl font-black mb-1">AI Surprise Mode 4.0</h1>
        <p className="text-pink-100 text-sm max-w-md mx-auto">
          Let the AI pick your meal while respecting your allergen rules, budget, and dietary restrictions!
        </p>
      </div>

      {loading ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
          <RotateCw className="animate-spin text-4xl text-rose-500 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">Curating a safe culinary surprise...</p>
        </div>
      ) : surprise ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm text-center space-y-6">
          <span className="px-3 py-1 bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 font-bold text-xs rounded-full uppercase">
            {surprise.surpriseTag || '🎉 Curated Culinary Adventure'}
          </span>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white">{surprise.name}</h2>
          <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">{surprise.whySurprise}</p>
          <div className="text-xl font-extrabold text-slate-900 dark:text-white">₹{surprise.price || 350}</div>

          <div className="flex justify-center gap-4 pt-4">
            <button onClick={fetchSurprise} className="px-6 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl transition-colors">
              🔄 Try Another Surprise
            </button>
            <button className="px-8 py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow transition-colors">
              Accept Surprise & Order
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
