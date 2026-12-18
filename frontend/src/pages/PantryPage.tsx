import React, { useState } from 'react';
import { recommendationApi } from '../services/api';
import { Food } from '../types';
import { FoodCard } from '../components/FoodCard';
import { BookOpen, Plus, X, Sparkles, Check, ShoppingBag, ArrowRight } from 'lucide-react';

const COMMON_PANTRY = [
  'Salmon', 'Eggs', 'Avocado', 'Dark Chocolate', 'Oats', 'Tofu', 'Spinach',
  'Garlic', 'Tomato', 'Quinoa', 'Greek Yogurt', 'Chicken Breast', 'Olive Oil',
  'Chickpeas', 'Rice', 'Almonds', 'Berries'
];

export const PantryPage: React.FC = () => {
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([
    'Eggs', 'Avocado', 'Salmon', 'Garlic'
  ]);
  const [customInput, setCustomInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<Array<{
    food: Food;
    match_score: number;
    matching_ingredients: string[];
    missing_ingredients: string[];
  }> | null>(null);

  const toggleIngredient = (ing: string) => {
    setSelectedIngredients(prev =>
      prev.includes(ing) ? prev.filter(i => i !== ing) : [...prev, ing]
    );
  };

  const handleAddCustom = () => {
    if (customInput.trim() && !selectedIngredients.includes(customInput.trim())) {
      setSelectedIngredients(prev => [...prev, customInput.trim()]);
      setCustomInput('');
    }
  };

  const handleSearchPantry = async () => {
    if (selectedIngredients.length === 0) return;
    setIsLoading(true);
    try {
      const res = await recommendationApi.getPantryRecommendations(selectedIngredients);
      setResults(res.matched_foods);
    } catch (err) {
      console.error('Failed pantry search:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
          <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
          <span>Smart Pantry & Leftover Engine</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100">
          What's in Your Fridge & Pantry?
        </h1>
        <p className="text-sm text-slate-400 max-w-xl mx-auto">
          Select what you have at home. We'll match recipes to minimize food waste and optimize bio-nutritional mood benefits.
        </p>
      </div>

      {/* Ingredient Selector Box */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-200">Select Available Ingredients</h3>
          <span className="text-xs text-slate-400 font-semibold">
            {selectedIngredients.length} Selected
          </span>
        </div>

        {/* Quick Chip Selector Grid */}
        <div className="flex flex-wrap gap-2">
          {COMMON_PANTRY.map((ing) => {
            const isSelected = selectedIngredients.includes(ing);
            return (
              <button
                key={ing}
                onClick={() => toggleIngredient(ing)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300 shadow-sm'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {isSelected && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                <span>{ing}</span>
              </button>
            );
          })}
        </div>

        {/* Custom Input */}
        <div className="flex items-center gap-2 pt-2 border-t border-slate-800/80">
          <input
            type="text"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddCustom()}
            placeholder="Add custom ingredient (e.g. Mushroom, Basil)..."
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
          <button
            onClick={handleAddCustom}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 flex items-center gap-1"
          >
            <Plus className="w-4 h-4 text-cyan-400" />
            <span>Add</span>
          </button>
        </div>

        {/* Action Button */}
        <button
          onClick={handleSearchPantry}
          disabled={isLoading || selectedIngredients.length === 0}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-teal-500 to-emerald-400 hover:from-cyan-400 hover:to-emerald-300 text-slate-950 font-extrabold text-xs shadow-lg shadow-cyan-500/20 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <span>Matching Pantry Items...</span>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-slate-950" />
              <span>Find Recipes I Can Cook Now</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>

      {/* Results Display */}
      {results && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-400" />
            Pantry Matches ({results.length} Recipes Found)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map(({ food, match_score, matching_ingredients, missing_ingredients }, idx) => (
              <div key={food.id} className="space-y-3">
                <FoodCard
                  food={food}
                  badge={`${Math.round(match_score * 100)}% Pantry Match`}
                  badgeColor="bg-cyan-500/20 text-cyan-300 border-cyan-500/30"
                />

                {/* Match Ingredient breakdown */}
                <div className="glass-card p-3 rounded-xl space-y-2 border border-slate-800 text-xs">
                  <div>
                    <span className="text-[10px] text-emerald-400 font-bold uppercase block">
                      ✓ In Your Kitchen:
                    </span>
                    <span className="text-slate-300 text-[11px]">
                      {matching_ingredients.join(', ') || 'Basic seasonings'}
                    </span>
                  </div>

                  {missing_ingredients.length > 0 && (
                    <div>
                      <span className="text-[10px] text-amber-400 font-bold uppercase block">
                        + Need to Buy ({missing_ingredients.length}):
                      </span>
                      <span className="text-slate-400 text-[11px]">
                        {missing_ingredients.join(', ')}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
