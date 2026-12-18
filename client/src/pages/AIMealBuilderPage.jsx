import React, { useState } from 'react';
import { Sparkles, Utensils, DollarSign, CheckCircle2, RefreshCw } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function AIMealBuilderPage() {
  const [budget, setBudget] = useState(500);
  const [cuisine, setCuisine] = useState('Indian');
  const [loading, setLoading] = useState(false);
  const [combo, setCombo] = useState(null);

  const { addToCart } = useCart();

  const handleGenerateCombo = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/recommendations/combo-optimizer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ budget, cuisine })
      });
      const data = await res.json();
      if (data.success && data.data) {
        setCombo(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn text-slate-800 dark:text-white">
      
      {/* Header */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white shadow-2xl space-y-3">
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-amber-200" />
          <span>4-Course Budget Optimization</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
          AI Meal Combo Builder 🍱
        </h1>
        <p className="text-sm sm:text-base font-semibold text-orange-100 max-w-xl">
          Set your exact target budget and preferred flavor. The AI Food Brain builds a 4-part meal (Starter, Main, Beverage, Dessert) that guarantees maximum satisfaction without overspending!
        </p>
      </div>

      {/* Input Form */}
      <div className="glass-card p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="text-xs font-black uppercase text-slate-400 block mb-2">Target Budget (₹)</label>
            <input
              type="number"
              value={budget}
              onChange={e => setBudget(e.target.value)}
              className="w-full p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-black text-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label className="text-xs font-black uppercase text-slate-400 block mb-2">Cuisine Preference</label>
            <select
              value={cuisine}
              onChange={e => setCuisine(e.target.value)}
              className="w-full p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="Indian">Indian Thali & Curries</option>
              <option value="Chinese">Chinese Noodles & Dim Sum</option>
              <option value="Italian">Italian Pasta & Pizza</option>
              <option value="South Indian">South Indian Dosa & Feast</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleGenerateCombo}
          disabled={loading}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white font-black text-sm shadow-xl flex items-center justify-center gap-2 transition"
        >
          <Sparkles className="w-5 h-5" />
          <span>{loading ? 'AI Optimizing Meal Combo...' : 'Build Optimal Meal Combo'}</span>
        </button>
      </div>

      {/* Generated Combo Display */}
      {combo && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-orange-500/30 shadow-2xl space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h3 className="font-black text-xl">✨ Optimized 4-Course Meal</h3>
              <p className="text-xs text-slate-500">Calculated for maximum nutritional & flavor balance under ₹{combo.targetBudget}</p>
            </div>
            <span className="px-4 py-2 rounded-2xl bg-emerald-500 text-white font-black text-lg">
              Total: ₹{combo.totalPrice}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
              <span className="text-[10px] font-black uppercase text-orange-500">Starter</span>
              <h4 className="font-bold text-sm">{combo.starter.name}</h4>
              <span className="text-xs font-black text-slate-500">₹{combo.starter.price}</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
              <span className="text-[10px] font-black uppercase text-orange-500">Main Course</span>
              <h4 className="font-bold text-sm">{combo.main.name}</h4>
              <span className="text-xs font-black text-slate-500">₹{combo.main.price}</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
              <span className="text-[10px] font-black uppercase text-orange-500">Beverage</span>
              <h4 className="font-bold text-sm">{combo.drink.name}</h4>
              <span className="text-xs font-black text-slate-500">₹{combo.drink.price}</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
              <span className="text-[10px] font-black uppercase text-orange-500">Dessert</span>
              <h4 className="font-bold text-sm">{combo.dessert.name}</h4>
              <span className="text-xs font-black text-slate-500">₹{combo.dessert.price}</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs font-bold text-amber-800 dark:text-amber-300">
            <strong>💡 WHY:</strong> {combo.why}
          </div>

          <button
            onClick={() => {
              addToCart({ id: 'combo-1', name: `AI 4-Course ${cuisine} Meal Combo`, price: combo.totalPrice, description: `${combo.starter.name} + ${combo.main.name} + ${combo.drink.name} + ${combo.dessert.name}` });
              alert('Complete 4-Course Meal Combo added to your cart!');
            }}
            className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-sm shadow-lg flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-5 h-5" /> Add Complete Combo to Order
          </button>
        </div>
      )}

    </div>
  );
}
