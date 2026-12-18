import React, { useState } from 'react';
import { api } from '../services/api';
import FoodCard from '../components/FoodCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { ShoppingBag, Utensils, Sparkles, Plus, Trash2, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function PantryLeftoverPage() {
  const [activeTab, setActiveTab] = useState('pantry');
  const [pantryInput, setPantryInput] = useState('');
  const [pantryList, setPantryList] = useState(['Rice', 'Tomatoes', 'Onions', 'Garlic', 'Eggs']);
  const [matchedRecipes, setMatchedRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  // Leftover state
  const [leftoverInput, setLeftoverInput] = useState('');
  const [leftoversList, setLeftoversList] = useState(['Rice', 'Vegetables']);
  const [leftoverIdeas, setLeftoverIdeas] = useState([]);

  const handleAddPantryItem = (e) => {
    e.preventDefault();
    if (pantryInput.trim() && !pantryList.includes(pantryInput.trim())) {
      setPantryList([...pantryList, pantryInput.trim()]);
      setPantryInput('');
    }
  };

  const handleRemovePantryItem = (item) => {
    setPantryList(pantryList.filter(i => i !== item));
  };

  const handleMatchPantry = async () => {
    setLoading(true);
    try {
      const res = await api.matchPantryRecipes(pantryList);
      setMatchedRecipes(res.data || []);
    } catch (err) {
      console.error('Pantry match error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddLeftoverItem = (e) => {
    e.preventDefault();
    if (leftoverInput.trim() && !leftoversList.includes(leftoverInput.trim())) {
      setLeftoversList([...leftoversList, leftoverInput.trim()]);
      setLeftoverInput('');
    }
  };

  const handleTransformLeftovers = async () => {
    setLoading(true);
    try {
      const res = await api.transformLeftovers(leftoversList);
      setLeftoverIdeas(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-bold uppercase tracking-wider">
          <ShoppingBag className="w-4 h-4" />
          <span>Zero Food Waste Kitchen</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-zinc-100">
          Cook With What You Have
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
          Enter your pantry ingredients or leftover foods to discover instant recipe matches and safe meal transformations.
        </p>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="flex justify-center">
        <div className="bg-zinc-100 dark:bg-zinc-800 p-1.5 rounded-2xl inline-flex space-x-2">
          <button
            onClick={() => setActiveTab('pantry')}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'pantry'
                ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30'
                : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900'
            }`}
          >
            🥘 Cook With What You Have (Pantry Mode)
          </button>
          <button
            onClick={() => setActiveTab('leftovers')}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'leftovers'
                ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30'
                : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900'
            }`}
          >
            ♻️ Save My Leftovers (Leftover Mode)
          </button>
        </div>
      </div>

      {/* Tab 1: Pantry Mode */}
      {activeTab === 'pantry' && (
        <div className="space-y-8">
          
          {/* Ingredient Input Box */}
          <div className="glass-panel p-8 rounded-3xl space-y-6 max-w-3xl mx-auto">
            <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100">Add Available Pantry Ingredients</h3>

            <form onSubmit={handleAddPantryItem} className="flex items-center space-x-3">
              <input
                type="text"
                value={pantryInput}
                onChange={(e) => setPantryInput(e.target.value)}
                placeholder="e.g. Rice, Garlic, Tomatoes, Eggs, Cheese"
                className="flex-1 p-3 rounded-2xl bg-white dark:bg-zinc-800 text-xs border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:border-brand-500"
              />
              <button
                type="submit"
                className="px-5 py-3 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold flex items-center space-x-1"
              >
                <Plus className="w-4 h-4" />
                <span>Add</span>
              </button>
            </form>

            {/* Added Ingredients Chips */}
            <div className="flex flex-wrap gap-2 pt-2">
              {pantryList.map((item, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-1.5 rounded-xl bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300 text-xs font-semibold flex items-center space-x-2 border border-brand-200/50"
                >
                  <span>{item}</span>
                  <button onClick={() => handleRemovePantryItem(item)} className="hover:text-red-500">×</button>
                </span>
              ))}
            </div>

            <button
              onClick={handleMatchPantry}
              disabled={loading || pantryList.length === 0}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-brand-500 to-amber-500 hover:from-brand-600 hover:to-amber-600 text-white font-bold text-xs shadow-lg shadow-brand-500/25 flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4 h-4 text-amber-200" />
              <span>Find Recipes With My Ingredients ({pantryList.length})</span>
            </button>
          </div>

          {/* Matched Recipe Results */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Matching Recipe Dishes</h3>
            {loading ? (
              <LoadingSkeleton count={3} />
            ) : matchedRecipes.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {matchedRecipes.map((match, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="bg-emerald-500 text-white text-[11px] font-bold px-3 py-1 rounded-t-2xl flex justify-between items-center">
                      <span>{match.pantry_match_percentage}% INGREDIENTS MATCHED</span>
                      <span>{match.matched_ingredients_count}/{match.total_ingredients_count} Used</span>
                    </div>
                    <FoodCard food={match.food} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="glass-panel p-12 text-center rounded-3xl">
                <p className="text-zinc-500 text-sm">Add ingredients above and click "Find Recipes With My Ingredients" to display results.</p>
              </div>
            )}
          </div>

        </div>
      )}

      {/* Tab 2: Leftovers Mode */}
      {activeTab === 'leftovers' && (
        <div className="space-y-8">
          
          <div className="glass-panel p-8 rounded-3xl space-y-6 max-w-3xl mx-auto">
            <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100">Enter Leftover Food Items</h3>

            <form onSubmit={handleAddLeftoverItem} className="flex items-center space-x-3">
              <input
                type="text"
                value={leftoverInput}
                onChange={(e) => setLeftoverInput(e.target.value)}
                placeholder="e.g. Cooked Rice, Roast Chicken, Bread"
                className="flex-1 p-3 rounded-2xl bg-white dark:bg-zinc-800 text-xs border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:border-brand-500"
              />
              <button
                type="submit"
                className="px-5 py-3 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold"
              >
                Add Leftover
              </button>
            </form>

            <div className="flex flex-wrap gap-2">
              {leftoversList.map((item, idx) => (
                <span key={idx} className="px-3.5 py-1.5 rounded-xl bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 text-xs font-semibold flex items-center space-x-2">
                  <span>{item}</span>
                  <button onClick={() => setLeftoversList(leftoversList.filter(l => l !== item))}>×</button>
                </span>
              ))}
            </div>

            <button
              onClick={handleTransformLeftovers}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-xs shadow-lg shadow-emerald-500/25"
            >
              Generate Leftover Transformation Ideas
            </button>
          </div>

          {/* Ideas List */}
          <div className="space-y-4 max-w-4xl mx-auto">
            {leftoverIdeas.map((idea, idx) => (
              <div key={idx} className="glass-card p-6 rounded-3xl space-y-3 border-l-4 border-l-emerald-500">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-lg text-zinc-900 dark:text-zinc-100">{idea.suggested_dish}</h4>
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase">Leftover Transformation</span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed font-medium">
                  {idea.instructions}
                </p>
                {idea.storage_tip && (
                  <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 text-xs text-amber-800 dark:text-amber-300 flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-amber-600 flex-shrink-0" />
                    <span><strong>Food Storage Safety Tip:</strong> {idea.storage_tip}</span>
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
}
