import React, { useState } from 'react';
import { Camera, Check, Zap, Info } from 'lucide-react';

export default function FoodScannerPage() {
  const [loading, setLoading] = useState(false);
  const [scan, setScan] = useState(null);

  const handleScan = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/food-brain/food-scanner', { method: 'POST' });
      const json = await res.json();
      if (json.success) setScan(json.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white p-8 rounded-3xl shadow-xl mb-8">
        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          AI Food Photo Understanding 4.0
        </span>
        <h1 className="text-3xl font-black">AI Dish & Ingredient Recognition</h1>
        <p className="text-amber-100 text-sm mt-1">Upload a photo to visually identify dish name, ingredients, estimated portion & macros.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm text-center mb-8">
        <div className="w-20 h-20 bg-amber-100 dark:bg-amber-950 text-amber-600 rounded-3xl flex items-center justify-center text-3xl mx-auto mb-4">
          📸
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Upload or Capture Food Image</h2>
        <p className="text-xs text-slate-500 max-w-md mx-auto mb-6">Demonstrates neural visual recognition of dish features, portion size estimates, and ingredients.</p>

        <button
          onClick={handleScan}
          disabled={loading}
          className="px-8 py-3.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm rounded-2xl shadow-lg transition-all active:scale-95 disabled:opacity-50"
        >
          {loading ? 'Analyzing Food Image...' : 'Run Demonstration Scan'}
        </button>
      </div>

      {scan && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm space-y-6">
          <div className="flex justify-between items-start border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <span className="text-xs font-bold uppercase text-amber-600">Identified Dish</span>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">{scan.dishName}</h3>
              <p className="text-xs text-slate-500 mt-1">Cuisine: {scan.cuisine} • Portion: {scan.portionEstimate}</p>
            </div>
            <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-xs rounded-full">
              {scan.confidence}% Confidence
            </span>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase text-slate-400 mb-2">Visually Inferred Ingredients</h4>
            <div className="flex flex-wrap gap-2">
              {scan.ingredients.map((ing, i) => (
                <span key={i} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-lg">
                  {ing}
                </span>
              ))}
            </div>
          </div>

          <div className="p-4 bg-amber-50 dark:bg-amber-950/40 rounded-2xl border border-amber-200 dark:border-amber-800 text-xs text-slate-700 dark:text-slate-300">
            ⚠️ <strong>Macro Estimate:</strong> ~{scan.nutritionEstimate.calories} kcal ({scan.nutritionEstimate.proteinGrams}g Protein, {scan.nutritionEstimate.carbGrams}g Carbs). <em>All nutrition values are AI visual approximations.</em>
          </div>
        </div>
      )}
    </div>
  );
}
