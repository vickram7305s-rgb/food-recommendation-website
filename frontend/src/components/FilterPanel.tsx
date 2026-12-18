import React from 'react';
import { FilterState } from '../types';
import { Filter, RotateCcw, Search, Flame, Clock, Sliders } from 'lucide-react';

interface FilterPanelProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  onReset: () => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({ filters, setFilters, onReset }) => {
  const handleChange = (key: keyof FilterState, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
          <Filter className="w-4 h-4 text-emerald-400" />
          Filter & Fine-Tune Culinary Options
        </h3>
        <button
          onClick={onReset}
          className="text-xs text-slate-400 hover:text-emerald-400 flex items-center gap-1 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search */}
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1.5">Search Food Name or Ingredients</label>
          <div className="relative">
            <input
              type="text"
              value={filters.search}
              onChange={(e) => handleChange('search', e.target.value)}
              placeholder="e.g. Avocado, Salmon, Chocolate..."
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
            />
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          </div>
        </div>

        {/* Dietary */}
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1.5">Dietary Filter</label>
          <select
            value={filters.dietary}
            onChange={(e) => handleChange('dietary', e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
          >
            <option value="all">All Dietary Types</option>
            <option value="vegetarian">Vegetarian Only</option>
            <option value="vegan">Vegan Only</option>
            <option value="keto">Keto Friendly</option>
            <option value="gluten_free">Gluten-Free</option>
          </select>
        </div>

        {/* Cuisine */}
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1.5">Cuisine</label>
          <select
            value={filters.cuisine}
            onChange={(e) => handleChange('cuisine', e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
          >
            <option value="all">All Cuisines</option>
            <option value="Italian">Italian</option>
            <option value="Japanese">Japanese</option>
            <option value="Indian">Indian</option>
            <option value="Mexican">Mexican</option>
            <option value="Mediterranean">Mediterranean</option>
            <option value="American">American</option>
            <option value="Thai">Thai</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-slate-800/80">
        {/* Spice Level */}
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1.5">Spice Preference</label>
          <select
            value={filters.spice_level}
            onChange={(e) => handleChange('spice_level', e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
          >
            <option value="all">Any Spice Level</option>
            <option value="mild">Mild 🌿</option>
            <option value="medium">Medium 🌶️</option>
            <option value="spicy">Spicy 🔥</option>
            <option value="extra_spicy">Extra Spicy 🌋</option>
          </select>
        </div>

        {/* Max Prep Time Slider */}
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="font-semibold text-slate-300 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-emerald-400" /> Max Prep Time
            </span>
            <span className="text-emerald-400 font-bold">{filters.max_prep_time} min</span>
          </div>
          <input
            type="range"
            min="10"
            max="120"
            step="5"
            value={filters.max_prep_time}
            onChange={(e) => handleChange('max_prep_time', Number(e.target.value))}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
          />
        </div>

        {/* Max Calories Slider */}
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="font-semibold text-slate-300 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-400" /> Max Calories
            </span>
            <span className="text-amber-400 font-bold">{filters.max_calories} kcal</span>
          </div>
          <input
            type="range"
            min="200"
            max="1500"
            step="50"
            value={filters.max_calories}
            onChange={(e) => handleChange('max_calories', Number(e.target.value))}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
          />
        </div>
      </div>
    </div>
  );
};
