import React, { useState, useEffect } from 'react';
import { User, Zap, PieChart, TrendingUp } from 'lucide-react';

export default function FoodProfilePage() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/food-brain/food-profile')
      .then(res => res.json())
      .then(json => {
        if (json.success) setProfile(json.data);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 text-white p-8 rounded-3xl shadow-xl mb-8">
        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          AI Food Profile 4.0
        </span>
        <h1 className="text-3xl font-black">How the AI Understands Your Taste</h1>
        <p className="text-amber-100 text-sm mt-1">Personalized food DNA, spice tolerance, sweetness curve, and exploration score.</p>
      </div>

      {loading ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-slate-500 font-medium">Aggregating personal food DNA profile...</p>
        </div>
      ) : profile ? (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-600 mb-2">AI Summary Insight</h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium bg-amber-50 dark:bg-amber-950/40 p-5 rounded-2xl border border-amber-200 dark:border-amber-800 mb-6">
              💡 {profile.explanationText}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-center border border-slate-100 dark:border-slate-700">
                <span className="text-xs text-slate-400 font-semibold uppercase block mb-1">Spice Tolerance</span>
                <span className="text-lg font-black text-slate-900 dark:text-white">{profile.spiceTolerance}</span>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-center border border-slate-100 dark:border-slate-700">
                <span className="text-xs text-slate-400 font-semibold uppercase block mb-1">Sweet Preference</span>
                <span className="text-lg font-black text-slate-900 dark:text-white">{profile.sweetPreference}</span>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-center border border-slate-100 dark:border-slate-700">
                <span className="text-xs text-slate-400 font-semibold uppercase block mb-1">Average Meal Spend</span>
                <span className="text-lg font-black text-slate-900 dark:text-white">{profile.averageSpend}</span>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-center border border-slate-100 dark:border-slate-700">
                <span className="text-xs text-slate-400 font-semibold uppercase block mb-1">Exploration Score</span>
                <span className="text-lg font-black text-amber-600">{profile.explorationScore}/100</span>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
