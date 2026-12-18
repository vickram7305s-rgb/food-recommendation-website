import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import LoadingSkeleton from '../components/LoadingSkeleton';
import FoodCard from '../components/FoodCard';
import { Sparkles, Flame, Award, Compass, Heart, Calendar, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();
  const [personality, setPersonality] = useState(null);
  const [savedFoods, setSavedFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadDashboardData();
  }, []);

  async function loadDashboardData() {
    setLoading(true);
    try {
      const pRes = await api.getUserPersonality();
      const sRes = await api.getSavedFoods();
      setPersonality(pRes.data);
      setSavedFoods(sRes.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Hero Welcome Banner */}
      <div className="glass-panel p-8 sm:p-10 rounded-3xl hero-gradient border-2 border-brand-200/60 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-3 text-center sm:text-left">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Personalized Dashboard</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-zinc-100">
            {getGreeting()}, {user?.name || 'Food Explorer'} 👋
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            How are you feeling today? Express your mood to discover tailored culinary recommendations.
          </p>
        </div>

        {/* Quick Streak & Actions */}
        <div className="flex items-center space-x-4">
          <div className="p-4 rounded-2xl bg-white dark:bg-zinc-800 shadow-md border border-zinc-200 dark:border-zinc-700 text-center">
            <div className="flex items-center justify-center space-x-1 text-orange-500 font-black text-xl">
              <Flame className="w-5 h-5 fill-orange-500" />
              <span>{user?.streak_days || 7}</span>
            </div>
            <span className="text-[10px] uppercase font-bold text-zinc-400">Day Streak</span>
          </div>

          <button
            onClick={() => navigate('/analyze-mood')}
            className="px-6 py-4 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs shadow-lg shadow-brand-500/30 flex items-center space-x-2"
          >
            <span>Analyze Mood</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {loading ? (
        <LoadingSkeleton count={3} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Personality Card & Quest */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* AI Food Personality Card */}
            {personality && (
              <div className="glass-panel p-6 rounded-3xl space-y-4 border-l-4 border-l-brand-500">
                <div className="flex items-center space-x-2 text-brand-600 dark:text-brand-400">
                  <Award className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Your AI Food Persona</span>
                </div>
                <div>
                  <h3 className="text-2xl font-black text-zinc-900 dark:text-zinc-100">{personality.personality_label}</h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1 leading-relaxed">{personality.description}</p>
                </div>
                <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-zinc-400 block text-[10px] uppercase font-bold">Favorite Cuisine</span>
                    <span className="font-bold text-zinc-800 dark:text-zinc-200">{personality.favorite_cuisine}</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 block text-[10px] uppercase font-bold">Spice Level</span>
                    <span className="font-bold text-zinc-800 dark:text-zinc-200">{personality.favorite_spice}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Today's Food Quest */}
            <div className="glass-panel p-6 rounded-3xl space-y-3">
              <div className="flex items-center space-x-2 text-amber-500">
                <Compass className="w-5 h-5" />
                <h4 className="font-bold text-sm uppercase tracking-wider">Today's Culinary Quest</h4>
              </div>
              <h5 className="font-extrabold text-base text-zinc-900 dark:text-zinc-100">Try one dish from a new cuisine</h5>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Explore a cuisine outside your usual preferences to earn 50 reward points & unlock the Cuisine Explorer badge.
              </p>
              <Link to="/foods" className="text-xs font-bold text-brand-500 hover:underline inline-block pt-1">
                Explore Food Catalog →
              </Link>
            </div>

          </div>

          {/* Saved Favorites & Meal Plan Cards */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Saved Favorites Preview */}
            <div className="glass-panel p-6 rounded-3xl space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
                <div className="flex items-center space-x-2">
                  <Heart className="w-5 h-5 text-rose-500" />
                  <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100">Saved Favorites ({savedFoods.length})</h3>
                </div>
                <Link to="/profile" className="text-xs font-bold text-brand-500 hover:underline">View All</Link>
              </div>

              {savedFoods.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {savedFoods.slice(0, 2).map((food) => (
                    <FoodCard key={food.id} food={food} isSavedInitial={true} />
                  ))}
                </div>
              ) : (
                <p className="text-xs text-zinc-400 py-6 text-center">No saved foods yet. Save foods to access them quickly here.</p>
              )}
            </div>

            {/* Quick Feature Shortcut Grid */}
            <div className="grid grid-cols-2 gap-4">
              <Link to="/meal-planner" className="glass-card p-5 rounded-2xl space-y-2 hover:border-brand-500 transition-all block">
                <Calendar className="w-6 h-6 text-brand-500" />
                <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">7-Day Meal Planner</h4>
                <p className="text-[11px] text-zinc-500">Plan weekly meals & generate smart grocery lists.</p>
              </Link>

              <Link to="/pantry" className="glass-card p-5 rounded-2xl space-y-2 hover:border-brand-500 transition-all block">
                <Compass className="w-6 h-6 text-emerald-500" />
                <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">Pantry & Leftovers</h4>
                <p className="text-[11px] text-zinc-500">Cook with what you have & save leftover ingredients.</p>
              </Link>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
