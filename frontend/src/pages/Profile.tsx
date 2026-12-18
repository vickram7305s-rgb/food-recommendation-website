import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserPreference } from '../types';
import { User, Settings, Flame, ShieldCheck, Check, Save } from 'lucide-react';

const DIETARY_OPTIONS = [
  { id: 'no_preference', label: 'No Preference / Flexitarian' },
  { id: 'vegetarian', label: 'Vegetarian Only' },
  { id: 'vegan', label: 'Strict Vegan' },
  { id: 'keto', label: 'Keto / Low-Carb' },
];

const ALLERGY_OPTIONS = ['Nuts', 'Peanuts', 'Dairy', 'Gluten', 'Soy', 'Shellfish', 'Eggs'];

const CUISINE_OPTIONS = ['Italian', 'Japanese', 'Indian', 'Mexican', 'Mediterranean', 'American', 'Thai'];

export const Profile: React.FC = () => {
  const { user, preferences, updatePreferences } = useAuth();
  const [prefs, setPrefs] = useState<UserPreference>(
    preferences || {
      dietary_type: 'no_preference',
      cuisines: ['Italian', 'Japanese', 'Indian', 'Mexican'],
      avoid_ingredients: [],
      allergies: [],
      spice_preference: 'medium',
      max_prep_time: 45,
      max_calories: 800
    }
  );

  const [savedSuccess, setSavedSuccess] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const toggleAllergy = (allergy: string) => {
    setPrefs(prev => ({
      ...prev,
      allergies: prev.allergies.includes(allergy)
        ? prev.allergies.filter(a => a !== allergy)
        : [...prev.allergies, allergy]
    }));
  };

  const toggleCuisine = (cuisine: string) => {
    setPrefs(prev => ({
      ...prev,
      cuisines: prev.cuisines.includes(cuisine)
        ? prev.cuisines.filter(c => c !== cuisine)
        : [...prev.cuisines, cuisine]
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSavedSuccess(false);
    try {
      await updatePreferences(prefs);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error('Failed saving preferences:', err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      
      {/* User Header */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 flex items-center justify-center font-bold text-2xl">
            {user?.name ? user.name[0].toUpperCase() : 'U'}
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-100">{user?.name || 'Guest User'}</h1>
            <p className="text-xs text-slate-400">{user?.email || 'Guest Mode (Local Preferences)'}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-bold text-amber-400">
          <Flame className="w-4 h-4 fill-amber-500" />
          <span>{user?.streak_days || 1} Day Streak</span>
        </div>
      </div>

      {/* Preferences Form */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Settings className="w-5 h-5 text-emerald-400" />
            Dietary Preferences & Safety Profile
          </h2>
          {savedSuccess && (
            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 animate-in fade-in">
              <Check className="w-4 h-4" /> Preferences Saved!
            </span>
          )}
        </div>

        {/* Dietary Type */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-300 block">Primary Dietary Requirement</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {DIETARY_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPrefs(prev => ({ ...prev, dietary_type: opt.id }))}
                className={`p-3 rounded-xl text-xs font-semibold text-left border transition-all ${
                  prefs.dietary_type === opt.id
                    ? 'bg-slate-800 border-emerald-500 text-emerald-300 ring-1 ring-emerald-500/40'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Allergies Hard Exclusion */}
        <div className="space-y-2 pt-2 border-t border-slate-800/80">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-rose-400" />
            Strict Allergy Exclusions (Hard Safety Filters)
          </label>
          <p className="text-[11px] text-slate-500">
            Selected allergens will NEVER be included in any food recommendations.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {ALLERGY_OPTIONS.map((allergy) => {
              const isSelected = prefs.allergies.includes(allergy);
              return (
                <button
                  key={allergy}
                  type="button"
                  onClick={() => toggleAllergy(allergy)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                    isSelected
                      ? 'bg-rose-500/20 border-rose-500/50 text-rose-300 shadow-sm'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  {isSelected ? `🚫 ${allergy}` : `+ ${allergy}`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Preferred Cuisines */}
        <div className="space-y-2 pt-2 border-t border-slate-800/80">
          <label className="text-xs font-semibold text-slate-300 block">Favorite Cuisines</label>
          <div className="flex flex-wrap gap-2">
            {CUISINE_OPTIONS.map((cuisine) => {
              const isSelected = prefs.cuisines.includes(cuisine);
              return (
                <button
                  key={cuisine}
                  type="button"
                  onClick={() => toggleCuisine(cuisine)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                    isSelected
                      ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  {isSelected ? `✓ ${cuisine}` : `+ ${cuisine}`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Save Button */}
        <div className="pt-4">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all"
          >
            <Save className="w-4 h-4 text-slate-950" />
            <span>{isSaving ? 'Saving Profile...' : 'Save Dietary Preferences'}</span>
          </button>
        </div>

      </div>

    </div>
  );
};
