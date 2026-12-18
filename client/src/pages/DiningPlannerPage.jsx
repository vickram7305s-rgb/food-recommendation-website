import React, { useState } from 'react';
import { Calendar, Users, DollarSign, Sparkles, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';

export default function DiningPlannerPage() {
  const [title, setTitle] = useState('Saturday Outing with Friends');
  const [guests, setGuests] = useState(4);
  const [date, setDate] = useState('2026-09-26');
  const [time, setTime] = useState('07:30 PM');
  const [budget, setBudget] = useState('₹400–₹700');
  const [cuisine, setCuisine] = useState('South Indian');

  const [planResult, setPlanResult] = useState(null);
  const [generating, setGenerating] = useState(false);

  const handleGeneratePlan = () => {
    setGenerating(true);
    setTimeout(() => {
      setPlanResult({
        restaurant: {
          id: '30939c63-21b7-4293-90f4-1e1802179e5b',
          name: 'Sri Annapoorna Comforts',
          address: 'Indiranagar, Bengaluru',
          rating: 4.8,
          distance_km: 1.8
        },
        recommended_table: 'Table 05 (Main Floor - 6 Seats)',
        estimated_total: 1800,
        suggested_dishes: [
          { name: 'Special Ghee Roast Dosa', count: 4, cost: 600 },
          { name: 'Traditional Filter Coffee Set', count: 4, cost: 240 },
          { name: 'Warm Turmeric Dal & Poori', count: 2, cost: 360 }
        ],
        ai_reason: 'Optimal seating for 4 guests within your ₹400-₹700 per person budget, located only 1.8 km away with 8 available tables.'
      });
      setGenerating(false);
    }, 1500);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-orange-600 via-amber-500 to-rose-500 text-white shadow-2xl space-y-3">
        <span className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full bg-white/20">
          Smart Event Planner
        </span>
        <h1 className="text-4xl font-black tracking-tight">AI Dining Event Planner 🗓️</h1>
        <p className="text-sm font-semibold opacity-90">
          Planning a dinner date, family gathering, or group outing? Let AI curate the perfect restaurant, seating layout, menu combo, and cost estimate.
        </p>
      </div>

      {/* Input Form */}
      <div className="glass-card p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl space-y-6">
        <div>
          <label className="block text-xs font-black uppercase text-zinc-500 mb-1">Event Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm font-bold"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-black uppercase text-zinc-500 mb-1">Guests</label>
            <input
              type="number"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full px-4 py-3 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-black uppercase text-zinc-500 mb-1">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-black uppercase text-zinc-500 mb-1">Time</label>
            <input
              type="text"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm font-bold"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            disabled={generating}
            onClick={handleGeneratePlan}
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-black text-sm shadow-xl shadow-orange-500/30 flex items-center space-x-2"
          >
            {generating ? <span>Curating Dining Plan...</span> : <><Sparkles className="w-5 h-5" /><span>Create AI Dining Plan</span></>}
          </button>
        </div>
      </div>

      {/* Plan Result */}
      {planResult && (
        <div className="glass-card p-8 rounded-3xl border-2 border-orange-500 space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4">
            <div>
              <span className="text-xs font-black uppercase text-orange-600 dark:text-orange-400 tracking-wider">Curated Plan for {title}</span>
              <h3 className="text-2xl font-black text-zinc-900 dark:text-white mt-0.5">{planResult.restaurant.name}</h3>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500 text-white font-black text-xs">⭐ {planResult.restaurant.rating}</span>
          </div>

          <p className="text-xs text-zinc-600 dark:text-zinc-300 font-medium p-3.5 rounded-2xl bg-orange-50 dark:bg-orange-950/30 border border-orange-200">
            "{planResult.ai_reason}"
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-bold">
            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 space-y-1">
              <span className="text-zinc-400 uppercase text-[10px]">Suggested Table</span>
              <p className="text-zinc-900 dark:text-white text-sm">{planResult.recommended_table}</p>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 space-y-1">
              <span className="text-zinc-400 uppercase text-[10px]">Estimated Group Cost</span>
              <p className="text-orange-600 dark:text-orange-400 text-sm">₹{planResult.estimated_total} (~₹{Math.round(planResult.estimated_total / guests)} / person)</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
