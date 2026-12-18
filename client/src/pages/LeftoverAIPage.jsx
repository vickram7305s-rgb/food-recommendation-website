import React, { useState } from 'react';
import { RotateCw, Check, Zap } from 'lucide-react';

export default function LeftoverAIPage() {
  const [input, setInput] = useState('rice, eggs, onions');
  const [recipes, setRecipes] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/food-brain/leftover-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ingredients: input.split(',').map(s => s.trim()) })
      });
      const json = await res.json();
      if (json.success) setRecipes(json.data.recipes);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-amber-600 text-white p-8 rounded-3xl shadow-xl mb-8">
        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          Leftover Intelligence 4.0
        </span>
        <h1 className="text-3xl font-black">Pantry Recipe Generator</h1>
        <p className="text-orange-100 text-sm mt-1">Enter whatever ingredients you have in your fridge to generate instant recipes.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm mb-8 flex flex-col md:flex-row items-center gap-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. rice, eggs, onions, paneer"
          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold outline-none"
        />
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full md:w-auto px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs rounded-xl shadow transition-colors"
        >
          {loading ? 'Finding Recipes...' : 'Generate Meal'}
        </button>
      </div>

      {recipes && (
        <div className="space-y-6">
          {recipes.map((rec, i) => (
            <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
              <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{rec.name}</h3>
                  <span className="text-xs text-slate-500">Prep: {rec.timeMins} mins • Difficulty: {rec.difficulty}</span>
                </div>
                <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 font-bold text-xs rounded-full">
                  {rec.matchScore}% Ingredient Match
                </span>
              </div>
              <ol className="space-y-2 list-decimal list-inside text-xs text-slate-700 dark:text-slate-300 font-medium">
                {rec.steps.map((st, sIdx) => (
                  <li key={sIdx}>{st}</li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
