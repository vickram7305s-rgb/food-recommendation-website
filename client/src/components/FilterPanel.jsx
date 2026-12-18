import React from 'react';
import { Filter, RotateCcw, Search, Check } from 'lucide-react';

const CUISINES = ['Italian', 'Indian', 'Japanese', 'Mexican', 'Mediterranean', 'American', 'Thai', 'French', 'Chinese', 'Greek'];
const MEAL_TYPES = ['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Dessert'];
const CATEGORIES = ['Comfort Food', 'Light Meal', 'Energy Booster', 'Sweet Treat', 'Hearty Soup', 'Spiced Delight', 'Healthy Bowl', 'Street Food'];
const SPICE_LEVELS = ['none', 'mild', 'medium', 'spicy', 'extra_spicy'];

export default function FilterPanel({ filters, onFilterChange, onReset }) {
  const handleChange = (key, value) => {
    onFilterChange({ ...filters, [key]: value });
  };

  return (
    <div className="glass-panel p-6 rounded-3xl space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-brand-500" />
          <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100">Filters</h3>
        </div>
        <button
          onClick={onReset}
          className="text-xs text-brand-600 dark:text-brand-400 font-semibold hover:underline flex items-center space-x-1"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset All</span>
        </button>
      </div>

      {/* Search Term */}
      <div>
        <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-2">
          Search Keywords
        </label>
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-3 text-zinc-400" />
          <input
            type="text"
            value={filters.search || ''}
            onChange={(e) => handleChange('search', e.target.value)}
            placeholder="Search food or ingredients..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-white dark:bg-zinc-800 text-sm border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:border-brand-500"
          />
        </div>
      </div>

      {/* Dietary Preference Toggles */}
      <div>
        <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-2">
          Dietary Restrictions
        </label>
        <div className="space-y-2">
          <label className="flex items-center space-x-2.5 text-sm cursor-pointer text-zinc-700 dark:text-zinc-300">
            <input
              type="checkbox"
              checked={filters.vegetarian === 'true'}
              onChange={(e) => handleChange('vegetarian', e.target.checked ? 'true' : '')}
              className="w-4 h-4 rounded text-brand-500 focus:ring-brand-500"
            />
            <span>Vegetarian Only</span>
          </label>
          <label className="flex items-center space-x-2.5 text-sm cursor-pointer text-zinc-700 dark:text-zinc-300">
            <input
              type="checkbox"
              checked={filters.vegan === 'true'}
              onChange={(e) => handleChange('vegan', e.target.checked ? 'true' : '')}
              className="w-4 h-4 rounded text-brand-500 focus:ring-brand-500"
            />
            <span>Vegan Only</span>
          </label>
        </div>
      </div>

      {/* Cuisine Select */}
      <div>
        <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-2">
          Cuisine
        </label>
        <select
          value={filters.cuisine || ''}
          onChange={(e) => handleChange('cuisine', e.target.value)}
          className="w-full p-2.5 rounded-xl bg-white dark:bg-zinc-800 text-sm border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:border-brand-500"
        >
          <option value="">All Cuisines</option>
          {CUISINES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Meal Type */}
      <div>
        <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-2">
          Meal Type
        </label>
        <select
          value={filters.meal_type || ''}
          onChange={(e) => handleChange('meal_type', e.target.value)}
          className="w-full p-2.5 rounded-xl bg-white dark:bg-zinc-800 text-sm border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:border-brand-500"
        >
          <option value="">All Meal Types</option>
          {MEAL_TYPES.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
      </div>

      {/* Spice Level */}
      <div>
        <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-2">
          Spice Level
        </label>
        <select
          value={filters.spice_level || ''}
          onChange={(e) => handleChange('spice_level', e.target.value)}
          className="w-full p-2.5 rounded-xl bg-white dark:bg-zinc-800 text-sm border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:border-brand-500"
        >
          <option value="">Any Spice Level</option>
          {SPICE_LEVELS.map((s) => (
            <option key={s} value={s}>{s.replace('_', ' ').toUpperCase()}</option>
          ))}
        </select>
      </div>

      {/* Max Prep Time Slider */}
      <div>
        <div className="flex justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
          <span>Max Prep Time</span>
          <span className="text-brand-500">{filters.max_prep_time || 60} mins</span>
        </div>
        <input
          type="range"
          min={10}
          max={60}
          step={5}
          value={filters.max_prep_time || 60}
          onChange={(e) => handleChange('max_prep_time', e.target.value)}
          className="w-full accent-brand-500"
        />
      </div>

    </div>
  );
}
