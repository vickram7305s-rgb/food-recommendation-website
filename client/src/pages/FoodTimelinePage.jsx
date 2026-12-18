import React, { useState, useEffect } from 'react';
import { Clock, Star, Smile, ShoppingBag, MapPin } from 'lucide-react';

export default function FoodTimelinePage() {
  const [timeline, setTimeline] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/food-brain/timeline')
      .then(res => res.json())
      .then(json => {
        if (json.success) setTimeline(json.data.timeline || []);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white p-8 rounded-3xl shadow-xl mb-8">
        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          Personal Food Timeline 4.0
        </span>
        <h1 className="text-3xl font-black">Your End-to-End Food Journey</h1>
        <p className="text-pink-100 text-sm mt-1">Mood → Craving → Recommendation → Restaurant → Order → Meal → Rating → Post-Meal Mood</p>
      </div>

      {loading ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-slate-500 font-medium">Loading your personal culinary journey timeline...</p>
        </div>
      ) : (
        <div className="relative border-l-2 border-purple-200 dark:border-purple-900 ml-4 space-y-8 pl-6">
          {timeline.map((item, idx) => (
            <div key={item.id || idx} className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
              <div className="absolute -left-[33px] top-6 w-5 h-5 rounded-full bg-purple-600 border-4 border-white dark:border-slate-900"></div>
              <div className="flex justify-between items-center text-xs text-slate-400 font-semibold mb-2">
                <span>{item.date}</span>
                <span className="px-2.5 py-0.5 bg-purple-50 dark:bg-purple-950 text-purple-600 font-bold rounded-full">{item.mood}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{item.mealName}</h3>
              <p className="text-xs text-slate-500 mb-3">📍 {item.restaurant}</p>
              <div className="flex items-center justify-between text-xs pt-3 border-t border-slate-100 dark:border-slate-800 font-semibold">
                <span>Rating: ⭐ {item.rating}/5</span>
                <span className="text-emerald-600 dark:text-emerald-400">Post-Meal: {item.moodAfter}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
