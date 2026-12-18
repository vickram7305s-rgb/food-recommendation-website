import React, { useState, useEffect } from 'react';
import { foodApi } from '../services/api';
import { Food, FilterState } from '../types';
import { FoodCard } from '../components/FoodCard';
import { FilterPanel } from '../components/FilterPanel';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { Search, Database, ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react';

export const SearchFoods: React.FC = () => {
  const [foods, setFoods] = useState<Food[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: 'all',
    cuisine: 'all',
    meal_type: 'all',
    dietary: 'all',
    spice_level: 'all',
    max_prep_time: 120,
    max_calories: 1500,
    sort_by: 'popularity'
  });

  const fetchFoods = async () => {
    setIsLoading(true);
    try {
      const res = await foodApi.getFoods({
        page,
        limit: 12,
        search: filters.search || undefined,
        cuisine: filters.cuisine !== 'all' ? filters.cuisine : undefined,
        dietary: filters.dietary !== 'all' ? filters.dietary : undefined,
        spice_level: filters.spice_level !== 'all' ? filters.spice_level : undefined,
        max_prep_time: filters.max_prep_time,
        max_calories: filters.max_calories
      });
      setFoods(res.foods);
      setTotalPages(res.total_pages);
      setTotalItems(res.total_items);
    } catch (err) {
      console.error('Failed to fetch foods:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchFoods();
  }, [page, filters]);

  const handleSeedDB = async () => {
    setIsLoading(true);
    try {
      await foodApi.seedDatabase();
      await fetchFoods();
    } catch (err) {
      console.error('Failed database seed:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      category: 'all',
      cuisine: 'all',
      meal_type: 'all',
      dietary: 'all',
      spice_level: 'all',
      max_prep_time: 120,
      max_calories: 1500,
      sort_by: 'popularity'
    });
    setPage(1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-2">
            <Search className="w-3.5 h-3.5 text-emerald-400" />
            <span>Full Culinary Database ({totalItems} Items Available)</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-100">
            Explore & Search Culinary Catalog
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Browse our entire collection of mood-enhancing dishes, nutritional profiles, and recipes.
          </p>
        </div>

        <button
          onClick={handleSeedDB}
          disabled={isLoading}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-teal-300 border border-teal-500/30 flex items-center gap-2 transition-all w-fit"
        >
          <Database className="w-4 h-4 text-teal-400" />
          <span>Reset / Seed 50+ Dishes</span>
        </button>
      </div>

      {/* Filter Panel */}
      <FilterPanel filters={filters} setFilters={setFilters} onReset={handleResetFilters} />

      {/* Food Grid */}
      {isLoading ? (
        <LoadingSkeleton count={6} />
      ) : foods.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {foods.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      ) : (
        <div className="glass-panel p-12 rounded-2xl text-center space-y-3 border border-slate-800">
          <Search className="w-10 h-10 text-slate-500 mx-auto" />
          <h3 className="text-base font-bold text-slate-200">No Food Items Match Criteria</h3>
          <p className="text-xs text-slate-400">Try loosening your search query or dietary filters.</p>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 bg-emerald-500 text-slate-950 font-bold text-xs rounded-xl hover:bg-emerald-400"
          >
            Reset All Filters
          </button>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-6 border-t border-slate-800">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1 || isLoading}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white disabled:opacity-50"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-xs font-bold text-slate-300">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages || isLoading}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white disabled:opacity-50"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}

    </div>
  );
};
