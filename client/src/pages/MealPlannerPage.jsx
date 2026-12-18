import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { Calendar, ShoppingBag, RefreshCw, CheckCircle2, Flame, Clock, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function MealPlannerPage() {
  const [planData, setPlanData] = useState(null);
  const [groceryList, setGroceryList] = useState(null);
  const [loading, setLoading] = useState(false);
  const [checkedItems, setCheckedItems] = useState({});

  useEffect(() => {
    loadSavedPlan();
  }, []);

  async function loadSavedPlan() {
    setLoading(true);
    try {
      const res = await api.getSavedMealPlan();
      if (res.data?.weekly_plan) {
        setPlanData(res.data.weekly_plan);
        setGroceryList(res.data.grocery_list);
      } else {
        handleGeneratePlan();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleGeneratePlan() {
    setLoading(true);
    try {
      const res = await api.generateMealPlan();
      setPlanData(res.data.weekly_plan);
      setGroceryList(res.data.grocery_list);
    } catch (err) {
      console.error('Plan generation error:', err);
    } finally {
      setLoading(false);
    }
  }

  const toggleGroceryCheck = (category, idx) => {
    const key = `${category}-${idx}`;
    setCheckedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <div>
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Calendar className="w-3.5 h-3.5" />
            <span>AI Weekly Meal Planner</span>
          </div>
          <h1 className="text-3xl font-black text-zinc-900 dark:text-zinc-100">
            Your Personalized 7-Day Meal Schedule
          </h1>
        </div>

        <button
          onClick={handleGeneratePlan}
          disabled={loading}
          className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-brand-500 to-amber-500 text-white font-bold text-xs shadow-lg shadow-brand-500/25 flex items-center space-x-2 self-start"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          <span>Regenerate Weekly Plan</span>
        </button>
      </div>

      {loading ? (
        <LoadingSkeleton count={4} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* 7-Day Grid */}
          <div className="lg:col-span-2 space-y-6">
            {planData?.map((dayObj) => (
              <div key={dayObj.day} className="glass-panel p-6 rounded-3xl space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
                  <h3 className="font-bold text-lg text-brand-600 dark:text-brand-400">{dayObj.day}</h3>
                  <span className="text-xs font-semibold text-zinc-400">4 Balanced Meals</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {dayObj.meals?.map((meal, idx) => (
                    <Link
                      key={idx}
                      to={`/foods/${meal.food_id}`}
                      className="glass-card p-3.5 rounded-2xl flex items-center space-x-3 hover:border-brand-500 transition-all block"
                    >
                      <img src={meal.image_url} alt={meal.food_name} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                      <div className="overflow-hidden">
                        <span className="text-[10px] uppercase font-bold text-brand-500">{meal.meal_type}</span>
                        <h4 className="font-bold text-xs truncate text-zinc-900 dark:text-zinc-100">{meal.food_name}</h4>
                        <div className="flex items-center space-x-2 text-[10px] text-zinc-400 mt-1">
                          <span className="flex items-center"><Flame className="w-3 h-3 text-orange-500 mr-0.5" />{meal.calories} kcal</span>
                          <span className="flex items-center"><Clock className="w-3 h-3 mr-0.5" />{meal.preparation_time}m</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Smart Categorized Grocery List */}
          <div className="lg:col-span-1">
            <div className="glass-panel p-6 rounded-3xl space-y-6 sticky top-28">
              <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="w-5 h-5 text-brand-500" />
                  <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100">Smart Grocery List</h3>
                </div>
                <span className="text-xs text-brand-500 font-bold">Auto-Grouped</span>
              </div>

              {groceryList && Object.keys(groceryList).length > 0 ? (
                <div className="space-y-5 max-h-[60vh] overflow-y-auto pr-1">
                  {Object.entries(groceryList).map(([category, items]) => {
                    if (!items || items.length === 0) return null;
                    return (
                      <div key={category} className="space-y-2">
                        <h4 className="text-xs font-extrabold uppercase tracking-wider text-zinc-400">{category}</h4>
                        <div className="space-y-1.5">
                          {items.map((item, idx) => {
                            const isChecked = checkedItems[`${category}-${idx}`];
                            return (
                              <label
                                key={idx}
                                className={`flex items-center space-x-2.5 p-2 rounded-xl text-xs cursor-pointer transition-colors ${
                                  isChecked ? 'line-through text-zinc-400 bg-zinc-100/50 dark:bg-zinc-800/40' : 'text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={Boolean(isChecked)}
                                  onChange={() => toggleGroceryCheck(category, idx)}
                                  className="w-3.5 h-3.5 rounded text-brand-500"
                                />
                                <span>{item.name} ({item.quantity}x)</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-zinc-400 text-center py-6">Generate a weekly plan to build your grocery list.</p>
              )}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
