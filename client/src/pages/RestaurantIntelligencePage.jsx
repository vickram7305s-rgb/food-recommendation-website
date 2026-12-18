import React, { useState, useEffect } from 'react';
import { Star, MapPin, Heart, Users, DollarSign, Info, CheckCircle } from 'lucide-react';

export default function RestaurantIntelligencePage() {
  const [intel, setIntel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/food-brain/restaurant-intel/1')
      .then(res => res.json())
      .then(json => {
        if (json.success) setIntel(json.data);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white p-8 rounded-3xl shadow-xl mb-8">
        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          AI Restaurant Intelligence 4.0
        </span>
        <h1 className="text-3xl font-black">AI-Generated Dining Profiles</h1>
        <p className="text-blue-100 text-sm mt-1">Deep ambiance analysis, review themes, and explainable match scores.</p>
      </div>

      {loading ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-slate-500">Generating AI Restaurant Intelligence...</p>
        </div>
      ) : intel ? (
        <div className="space-y-6">
          {/* Main Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-100 dark:border-slate-800 pb-6 mb-6">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">{intel.name}</h2>
                <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                  <span>🍛 {intel.cuisine}</span>
                  <span>•</span>
                  <span>💰 {intel.priceRange}</span>
                </div>
              </div>
              <div className="mt-4 md:mt-0 p-3 bg-blue-50 dark:bg-blue-950/60 rounded-2xl text-center border border-blue-100 dark:border-blue-900">
                <span className="text-xs text-blue-600 dark:text-blue-400 font-bold uppercase block">Overall Match</span>
                <span className="text-2xl font-black text-slate-900 dark:text-white">94%</span>
              </div>
            </div>

            {/* Why Choose */}
            <div className="bg-blue-50 dark:bg-blue-950/40 p-5 rounded-2xl border border-blue-200 dark:border-blue-800 mb-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300 mb-1">Why Choose This Restaurant?</h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">{intel.whyChoose}</p>
            </div>

            {/* Suitability Breakdown */}
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Suitability Scores</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {Object.entries(intel.suitabilityScores).map(([key, val]) => (
                <div key={key} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-center border border-slate-100 dark:border-slate-700">
                  <span className="text-xs font-semibold capitalize text-slate-500 block mb-1">{key}</span>
                  <span className="text-lg font-black text-slate-900 dark:text-white">{val}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
