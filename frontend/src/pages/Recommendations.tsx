import React, { useState, useEffect } from 'react';
import { useMood } from '../context/MoodContext';
import { recommendationApi } from '../services/api';
import { RecommendationCard } from '../components/RecommendationCard';
import { FilterPanel } from '../components/FilterPanel';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { FilterState, RecommendationResponse } from '../types';
import {
  Sparkles,
  ShieldAlert,
  SlidersHorizontal,
  RefreshCw,
  Utensils,
  AlertCircle
} from 'lucide-react';

export const Recommendations: React.FC = () => {
  const { activeRecommendation, currentInput, analyzeAndFetchRecommendations, isAnalyzing } = useMood();
  const [data, setData] = useState<RecommendationResponse | null>(activeRecommendation);
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: 'all',
    cuisine: 'all',
    meal_type: 'all',
    dietary: 'all',
    spice_level: 'all',
    max_prep_time: 90,
    max_calories: 1200,
    sort_by: 'score'
  });

  useEffect(() => {
    if (!activeRecommendation && currentInput) {
      analyzeAndFetchRecommendations(currentInput);
    } else {
      setData(activeRecommendation);
    }
  }, [activeRecommendation, currentInput]);

  const handleResetFilters = () => {
    setFilters({
      search: '',
      category: 'all',
      cuisine: 'all',
      meal_type: 'all',
      dietary: 'all',
      spice_level: 'all',
      max_prep_time: 90,
      max_calories: 1200,
      sort_by: 'score'
    });
  };

  const handleRefresh = () => {
    analyzeAndFetchRecommendations(currentInput || 'I had a stressful day and I want warm comfort food.');
  };

  // Filter recommendations based on active filter state
  const filteredItems = (data?.recommendations || []).filter((item) => {
    const food = item.food;
    if (filters.search && !food.name.toLowerCase().includes(filters.search.toLowerCase()) && !food.ingredients.some(i => i.toLowerCase().includes(filters.search.toLowerCase()))) {
      return false;
    }
    if (filters.cuisine !== 'all' && food.cuisine.toLowerCase() !== filters.cuisine.toLowerCase()) {
      return false;
    }
    if (filters.dietary === 'vegetarian' && !food.vegetarian) return false;
    if (filters.dietary === 'vegan' && !food.vegan) return false;
    if (filters.spice_level !== 'all' && food.spice_level.toLowerCase() !== filters.spice_level.toLowerCase()) return false;
    if (food.preparation_time > filters.max_prep_time) return false;
    if (food.calories > filters.max_calories) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-2">
            <Utensils className="w-3.5 h-3.5 text-emerald-400" />
            <span>AI Multi-Factor Recommendations</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-100">
            Your Tailored Culinary Matches
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Matched against your mood input: <span className="text-emerald-300 font-semibold italic">"{data?.mood_analysis?.raw_input || currentInput}"</span>
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={isAnalyzing}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-slate-700 flex items-center gap-2 transition-all w-fit"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${isAnalyzing ? 'animate-spin' : ''}`} />
          <span>Re-Analyze & Refresh</span>
        </button>
      </div>

      {/* Safety & Medical Disclaimer Banner */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-amber-300 block mb-0.5">Medical Safety Notice</span>
          {data?.disclaimer || "Mood to Food provides dietary suggestions strictly for mood enhancement & lifestyle preference. It is not medical or psychiatric treatment."}
        </div>
      </div>

      {/* Filter Controls Panel */}
      <FilterPanel filters={filters} setFilters={setFilters} onReset={handleResetFilters} />

      {/* Loading Skeleton */}
      {isAnalyzing ? (
        <LoadingSkeleton count={6} />
      ) : filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <RecommendationCard key={item.food.id} item={item} rank={idx + 1} />
          ))}
        </div>
      ) : (
        <div className="glass-panel p-12 rounded-2xl text-center space-y-4 border border-slate-800">
          <AlertCircle className="w-12 h-12 text-slate-500 mx-auto" />
          <h3 className="text-lg font-bold text-slate-200">No Food Matches Found</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Your current filters (max prep time {filters.max_prep_time} min, max calories {filters.max_calories} kcal) are too strict for your mood prompt.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs hover:bg-emerald-400 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}

    </div>
  );
};
