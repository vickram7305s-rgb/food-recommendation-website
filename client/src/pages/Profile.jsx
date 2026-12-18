import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import FoodCard from '../components/FoodCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { User, Settings, Bookmark, History, Shield, Save, Check } from 'lucide-react';

const CUISINE_OPTIONS = ['Italian', 'Indian', 'Japanese', 'Mexican', 'Mediterranean', 'American', 'Thai', 'French', 'Chinese', 'Greek'];

export default function Profile() {
  const { user, preferences, updatePreferencesState } = useAuth();
  const [activeTab, setActiveTab] = useState('preferences');
  const [savedFoods, setSavedFoods] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Form State
  const [form, setForm] = useState({
    dietary_type: preferences?.dietary_type || 'no_preference',
    cuisines: preferences?.cuisines || [],
    avoid_ingredients: preferences?.avoid_ingredients || [],
    spice_preference: preferences?.spice_preference || 'medium',
    max_prep_time: preferences?.max_prep_time || 60,
    max_calories: preferences?.max_calories || 1200
  });

  const [allergenInput, setAllergenInput] = useState('');

  useEffect(() => {
    if (activeTab === 'saved') {
      loadSavedFoods();
    } else if (activeTab === 'history') {
      loadHistory();
    }
  }, [activeTab]);

  async function loadSavedFoods() {
    setLoading(true);
    try {
      const res = await api.getSavedFoods();
      setSavedFoods(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function loadHistory() {
    setLoading(true);
    try {
      const res = await api.getRecommendationHistory();
      setHistory(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const handleCuisineToggle = (c) => {
    const current = form.cuisines || [];
    if (current.includes(c)) {
      setForm({ ...form, cuisines: current.filter(item => item !== c) });
    } else {
      setForm({ ...form, cuisines: [...current, c] });
    }
  };

  const handleAddAllergen = (e) => {
    e.preventDefault();
    if (allergenInput.trim()) {
      setForm({
        ...form,
        avoid_ingredients: [...(form.avoid_ingredients || []), allergenInput.trim()]
      });
      setAllergenInput('');
    }
  };

  const handleRemoveAllergen = (item) => {
    setForm({
      ...form,
      avoid_ingredients: (form.avoid_ingredients || []).filter(a => a !== item)
    });
  };

  const handleSavePreferences = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg('');
    try {
      const res = await api.updatePreferences(form);
      updatePreferencesState(res.data);
      setSuccessMsg('Personal preferences updated successfully!');
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (!user) {
    return (
      <div className="max-w-md mx-auto my-20 text-center space-y-4">
        <h2 className="text-2xl font-bold">Sign In Required</h2>
        <p className="text-zinc-500 text-sm">Please log in to manage your food profile and preferences.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* User Overview Header */}
      <div className="glass-panel p-8 rounded-3xl space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-brand-500 to-brand-400 text-white flex items-center justify-center font-black text-2xl shadow-lg shadow-brand-500/30">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-zinc-900 dark:text-zinc-100">{user.name}</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-500 text-xs font-bold border border-amber-500/20">
                  🏆 Food Legend
                </span>
              </div>
              <p className="text-xs text-zinc-500 mt-0.5">{user.email} • Account Role: <span className="uppercase font-bold text-brand-500">{user.role || 'Customer'}</span></p>
            </div>
          </div>

          {/* Tab Navigation Buttons */}
          <div className="flex items-center space-x-2 bg-zinc-100 dark:bg-zinc-800/80 p-1.5 rounded-2xl">
            {[
              { id: 'preferences', label: 'Preferences', icon: Settings },
              { id: 'saved', label: 'Saved Foods', icon: Bookmark },
              { id: 'history', label: 'History', icon: History }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
                    isActive
                      ? 'bg-white dark:bg-zinc-700 text-brand-600 dark:text-brand-400 shadow-md'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Rewards, Referral & Food Personality Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
          {/* 1. Rewards */}
          <div className="p-4 bg-gradient-to-br from-amber-500/10 to-orange-500/10 rounded-2xl border border-amber-500/20">
            <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">Mood2Food Rewards</span>
            <div className="flex items-baseline justify-between mt-1">
              <span className="text-2xl font-black text-zinc-900 dark:text-white">450 Pts</span>
              <span className="text-xs text-emerald-500 font-bold">₹45 Value</span>
            </div>
            <p className="text-[11px] text-zinc-500 mt-1">Earn 10 pts per ₹100 spent or review completed.</p>
          </div>

          {/* 2. Referral Code */}
          <div className="p-4 bg-gradient-to-br from-brand-500/10 to-rose-500/10 rounded-2xl border border-brand-500/20">
            <span className="text-[10px] font-bold text-brand-600 dark:text-brand-400 uppercase tracking-wider">Referral Code</span>
            <div className="flex items-center justify-between mt-1">
              <span className="text-xl font-black tracking-widest text-zinc-900 dark:text-white">VIKRAM20</span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText('VIKRAM20');
                  alert('Referral code copied!');
                }}
                className="px-3 py-1 bg-brand-500 text-white rounded-lg text-xs font-bold hover:bg-brand-600 transition"
              >
                Copy
              </button>
            </div>
            <p className="text-[11px] text-zinc-500 mt-1">Give ₹50 off to friends & get ₹50 when they order!</p>
          </div>

          {/* 3. Food Personality */}
          <div className="p-4 bg-gradient-to-br from-purple-500/10 to-indigo-500/10 rounded-2xl border border-purple-500/20">
            <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider">Food Personality</span>
            <div className="text-lg font-black text-zinc-900 dark:text-white mt-1">
              🔥 Spicy Explorer
            </div>
            <p className="text-[11px] text-zinc-500 mt-1">Top match: Biryani, Schezwan & Mexican Bowls.</p>
          </div>
        </div>
      </div>

      {/* Tab 1: Food Preferences Form */}
      {activeTab === 'preferences' && (
        <form onSubmit={handleSavePreferences} className="glass-panel p-8 rounded-3xl space-y-8 max-w-4xl mx-auto">
          
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4">
            <div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">Personal Culinary Preferences</h2>
              <p className="text-xs text-zinc-500 mt-1">Configure your dietary restrictions and favorite cuisines for high precision recommendations.</p>
            </div>
            {successMsg && (
              <div className="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 text-xs font-bold flex items-center space-x-1.5">
                <Check className="w-4 h-4" />
                <span>{successMsg}</span>
              </div>
            )}
          </div>

          {/* Dietary Type */}
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500">Dietary Type</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { id: 'no_preference', label: 'No Preference' },
                { id: 'vegetarian', label: 'Vegetarian' },
                { id: 'vegan', label: 'Vegan' },
                { id: 'non_vegetarian', label: 'Non-Vegetarian' }
              ].map((dt) => (
                <button
                  key={dt.id}
                  type="button"
                  onClick={() => setForm({ ...form, dietary_type: dt.id })}
                  className={`p-3.5 rounded-2xl text-xs font-bold border transition-all ${
                    form.dietary_type === dt.id
                      ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 ring-2 ring-brand-500/20'
                      : 'border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  {dt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Favorite Cuisines */}
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500">Favorite Cuisines</label>
            <div className="flex flex-wrap gap-2">
              {CUISINE_OPTIONS.map((c) => {
                const selected = (form.cuisines || []).includes(c);
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => handleCuisineToggle(c)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                      selected
                        ? 'bg-brand-500 text-white border-brand-500 shadow-md'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700'
                    }`}
                  >
                    {selected ? '✓ ' : '+ '}{c}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Avoid Ingredients / Allergens */}
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500">Avoid Ingredients / Allergens</label>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={allergenInput}
                onChange={(e) => setAllergenInput(e.target.value)}
                placeholder="e.g. peanuts, dairy, gluten"
                className="flex-1 p-2.5 rounded-xl bg-white dark:bg-zinc-800 text-xs border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:border-brand-500"
              />
              <button
                onClick={handleAddAllergen}
                type="button"
                className="px-4 py-2.5 rounded-xl bg-zinc-800 text-white dark:bg-zinc-700 text-xs font-bold"
              >
                Add Ingredient
              </button>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {(form.avoid_ingredients || []).map((item, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-xl bg-red-100 dark:bg-red-950/40 text-red-700 dark:text-red-300 text-xs font-semibold flex items-center space-x-1.5"
                >
                  <span>{item}</span>
                  <button type="button" onClick={() => handleRemoveAllergen(item)} className="hover:text-red-900">×</button>
                </span>
              ))}
            </div>
          </div>

          {/* Submit Action */}
          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-8 py-3 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm shadow-lg shadow-brand-500/30 flex items-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Saving Preferences...' : 'Save Preferences'}</span>
            </button>
          </div>

        </form>
      )}

      {/* Tab 2: Saved Foods Gallery */}
      {activeTab === 'saved' && (
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">Saved Bookmarked Foods</h2>
          {loading ? (
            <LoadingSkeleton count={4} />
          ) : savedFoods.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {savedFoods.map((food) => (
                <FoodCard key={food.id} food={food} isSavedInitial={true} />
              ))}
            </div>
          ) : (
            <div className="glass-panel p-12 text-center rounded-3xl">
              <p className="text-zinc-500 text-sm">No saved foods yet. Browse recommendations and click the bookmark button to save items here.</p>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: History */}
      {activeTab === 'history' && (
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">Past Recommendations History</h2>
          {loading ? (
            <LoadingSkeleton count={3} />
          ) : history.length > 0 ? (
            <div className="space-y-3">
              {history.map((h) => (
                <div key={h.recommendation_id} className="glass-card p-5 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <img src={h.image_url} alt={h.food_name} className="w-12 h-12 rounded-xl object-cover" />
                    <div>
                      <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">{h.food_name}</h4>
                      <p className="text-xs text-zinc-500">For mood: {h.detected_mood} • Match: {h.match_score}%</p>
                    </div>
                  </div>
                  <span className="text-xs text-zinc-400">{new Date(h.created_at).toLocaleDateString()}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-panel p-12 text-center rounded-3xl">
              <p className="text-zinc-500 text-sm">No recommendation history recorded yet.</p>
            </div>
          )}
        </div>
      )}

    </div>
  );
}
