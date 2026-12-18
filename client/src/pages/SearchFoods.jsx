import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import FoodCard from '../components/FoodCard';
import FilterPanel from '../components/FilterPanel';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { Utensils, SlidersHorizontal } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

export default function SearchFoods() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || '';

  const [foods, setFoods] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ category: initialCategory });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    loadCatalog(filters);
  }, [filters]);

  async function loadCatalog(currentFilters) {
    setLoading(true);
    try {
      const res = await api.getFoods(currentFilters);
      setFoods(res.data.foods || []);
      setPagination(res.data.pagination || {});
    } catch (err) {
      console.error('Catalog load error:', err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Utensils className="w-3.5 h-3.5" />
            <span>Food Catalog & Search</span>
          </div>
          <h1 className="text-3xl font-black text-zinc-900 dark:text-zinc-100">
            Explore All Culinary Discoveries
          </h1>
        </div>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className="lg:hidden px-4 py-2.5 rounded-xl bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-xs font-bold flex items-center space-x-2 self-start"
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>Toggle Filter Panel</span>
        </button>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Filter Panel */}
        <div className={`lg:block ${showFilters ? 'block' : 'hidden'} lg:col-span-1`}>
          <FilterPanel
            filters={filters}
            onFilterChange={(f) => setFilters(f)}
            onReset={() => setFilters({})}
          />
        </div>

        {/* Catalog Grid */}
        <div className="lg:col-span-3 space-y-6">
          {loading ? (
            <LoadingSkeleton count={6} />
          ) : foods.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {foods.map((food) => (
                <FoodCard key={food.id} food={food} />
              ))}
            </div>
          ) : (
            <div className="glass-panel p-12 text-center rounded-3xl space-y-3">
              <h3 className="font-bold text-base">No Food Items Found</h3>
              <p className="text-xs text-zinc-500">Try broadening your search term or clearing filter options.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
