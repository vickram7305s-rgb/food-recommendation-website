import React, { useState } from 'react';
import { Heart, Calendar, Users, Briefcase, Zap } from 'lucide-react';

export default function OccasionPlannerPage() {
  const [occasion, setOccasion] = useState('date');
  const [budget, setBudget] = useState(1000);
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePlan = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/food-brain/occasion-planner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ occasion, budget })
      });
      const json = await res.json();
      if (json.success) setPlan(json.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 text-white p-8 rounded-3xl shadow-xl mb-8">
        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          AI Special Occasion Planner 4.0
        </span>
        <h1 className="text-3xl font-black">Date & Event Dining Concierge</h1>
        <p className="text-pink-100 text-sm mt-1">Generates restaurant recommendations, table preferences, dish suggestions & experience flow.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Occasion Type</label>
          <select
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium outline-none"
          >
            <option value="date">Romantic Date / Anniversary</option>
            <option value="birthday">Birthday Party</option>
            <option value="family">Family Gathering</option>
            <option value="friends">Friends Meetup</option>
            <option value="business">Business Dinner</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Budget Target (₹)</label>
          <input
            type="number"
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold outline-none"
          />
        </div>
        <div className="flex items-end">
          <button
            onClick={handlePlan}
            disabled={loading}
            className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow transition-colors active:scale-95 disabled:opacity-50"
          >
            {loading ? 'Designing Plan...' : 'Generate Occasion Plan'}
          </button>
        </div>
      </div>

      {plan && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <span className="text-xs font-bold uppercase text-rose-600">Matched Restaurant</span>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">{plan.recommendedRestaurant.name}</h2>
            <p className="text-xs text-slate-500">Ambiance Vibe Score: {plan.vibeScore}% • Table Seating: {plan.tablePreference}</p>
          </div>

          <div className="bg-rose-50 dark:bg-rose-950/40 p-4 rounded-2xl border border-rose-200 dark:border-rose-800 text-xs text-slate-700 dark:text-slate-300">
            💡 <strong>Why this works:</strong> {plan.why}
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase text-slate-400 mb-2">Suggested Dish Pairing Flow</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {plan.foodSuggestions.map((dish, i) => (
                <div key={i} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-700">
                  {i + 1}. {dish}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
