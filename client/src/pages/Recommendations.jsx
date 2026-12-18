import React, { useState } from 'react';
import { useMood } from '../context/MoodContext';
import RecommendationCard from '../components/RecommendationCard';
import FilterPanel from '../components/FilterPanel';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { Sparkles, SlidersHorizontal, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Recommendations() {
  const { currentAnalysis, recommendations, analyzing, processMood, currentInput } = useMood();
  const [filters, setFilters] = useState({});
  const [showFilterDrawer, setShowFilterDrawer] = useState(false);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    if (currentInput) {
      processMood(currentInput, newFilters);
    }
  };

  const handleResetFilters = () => {
    setFilters({});
    if (currentInput) {
      processMood(currentInput, {});
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Back Link */}
      <Link to="/analyze-mood" className="inline-flex items-center space-x-2 text-xs font-bold text-zinc-500 hover:text-brand-500">
        <ArrowLeft className="w-4 h-4" />
        <span>Change Mood Input</span>
      </Link>

      {/* Header Banner */}
      {currentAnalysis ? (
        <div className="glass-panel p-8 rounded-3xl border-l-8 border-l-brand-500 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-100 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Detected Mood: {currentAnalysis.detected_mood} ({currentAnalysis.confidence_score}% Confidence)</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-zinc-100">
                Here’s what fits your mood.
              </h1>
            </div>

            <button
              onClick={() => setShowFilterDrawer(!showFilterDrawer)}
              className="lg:hidden px-4 py-2.5 rounded-xl bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-xs font-bold flex items-center space-x-2 self-start"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filter Results</span>
            </button>
          </div>

          <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl">
            {currentAnalysis.explanation}
          </p>
        </div>
      ) : (
        <div className="text-center py-12 space-y-4">
          <h1 className="text-3xl font-black text-zinc-900 dark:text-zinc-100">Personalized Food Recommendations</h1>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm">
            Enter your current mood to receive custom AI recommendations.
          </p>
          <Link to="/analyze-mood" className="inline-block px-6 py-3 rounded-xl bg-brand-500 text-white font-bold text-sm">
            Analyze Your Mood
          </Link>
        </div>
      )}

      {/* Content Layout: Sidebar Filters + Recommendations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Desktop Sidebar Filters */}
        <div className={`lg:block ${showFilterDrawer ? 'block' : 'hidden'} lg:col-span-1`}>
          <FilterPanel
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
          />
        </div>

        {/* Recommendations List */}
        <div className="lg:col-span-3 space-y-6">
          {analyzing ? (
            <LoadingSkeleton count={6} />
          ) : recommendations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations.map((rec, idx) => (
                <RecommendationCard key={idx} recommendation={rec} />
              ))}
            </div>
          ) : (
            <div className="glass-panel p-12 text-center rounded-3xl space-y-4">
              <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-200">No Food Matches Found</h3>
              <p className="text-xs text-zinc-500 max-w-md mx-auto">
                No food items match your active filters and dietary constraints. Try adjusting your filters or resetting preference overrides.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-5 py-2.5 rounded-xl bg-brand-500 text-white text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
