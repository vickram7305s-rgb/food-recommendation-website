import React, { useState } from 'react';
import { Compass, MapPin, Calendar } from 'lucide-react';

export default function FoodTripPlannerPage() {
  const [destination, setDestination] = useState('Bengaluru');
  const [days, setDays] = useState(2);
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePlan = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/food-brain/food-trip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ destination, days })
      });
      const json = await res.json();
      if (json.success) setTrip(json.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white p-8 rounded-3xl shadow-xl mb-8">
        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          AI Food Trip Planner 4.0
        </span>
        <h1 className="text-3xl font-black">Destination Culinary Itineraries</h1>
        <p className="text-cyan-100 text-sm mt-1">Explores famous local dishes, iconic eateries, distance optimization & regional food heritage.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm mb-8 flex flex-col md:flex-row items-center gap-4">
        <div className="w-full md:w-1/2">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Destination City</label>
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold outline-none"
          />
        </div>
        <div className="w-full md:w-1/4">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Days</label>
          <input
            type="number"
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold outline-none"
          />
        </div>
        <button
          onClick={handlePlan}
          disabled={loading}
          className="w-full md:w-auto px-6 py-3 bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs rounded-xl shadow transition-colors mt-auto"
        >
          {loading ? 'Building Itinerary...' : 'Create Food Trip'}
        </button>
      </div>

      {trip && (
        <div className="space-y-6">
          {trip.itinerary.map((day) => (
            <div key={day.day} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-3 mb-4 flex items-center justify-between">
                <span className="text-sm font-extrabold text-cyan-600">Day {day.day} • {day.title}</span>
                <span className="text-xs text-slate-400 font-semibold">{trip.destination}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl"><strong>🥞 Breakfast:</strong> {day.breakfast}</div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl"><strong>🍛 Lunch:</strong> {day.lunch}</div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl"><strong>☕ Snack:</strong> {day.snack}</div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl"><strong>🌙 Dinner:</strong> {day.dinner}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
