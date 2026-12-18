import React, { useState, useEffect } from 'react';
import { BookOpen, Calendar, Clock, Star, Sparkles, Plus, Image as ImageIcon, CheckCircle, History } from 'lucide-react';

export default function FoodJournalPage() {
  const [entries, setEntries] = useState([]);
  const [aiInsights, setAiInsights] = useState([]);
  const [timeMachine, setTimeMachine] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [loading, setLoading] = useState(true);

  // New entry form state
  const [mealName, setMealName] = useState('');
  const [restaurantName, setRestaurantName] = useState('');
  const [mood, setMood] = useState('Happy 😊');
  const [rating, setRating] = useState('5.0');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    fetch('/api/journal')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setEntries(data.entries || []);
          setAiInsights(data.ai_insights || []);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));

    fetch('/api/journal/time-machine')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setTimeMachine(data.time_machine);
        }
      })
      .catch(err => console.error(err));
  }, []);

  const handleAddEntry = (e) => {
    e.preventDefault();
    if (!mealName) return;

    fetch('/api/journal', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        meal_name: mealName,
        restaurant_name: restaurantName,
        mood,
        rating: parseFloat(rating),
        notes
      })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setShowAddModal(false);
          setMealName('');
          setNotes('');
          // Refresh list
          fetch('/api/journal').then(r => r.json()).then(d => setEntries(d.entries || []));
        }
      });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900/80 border border-slate-800 rounded-3xl p-8 backdrop-blur-xl">
          <div>
            <div className="flex items-center gap-3 text-emerald-400 mb-2">
              <BookOpen size={28} />
              <span className="text-sm font-semibold uppercase tracking-wider">Culinary Memory Tracker</span>
            </div>
            <h1 className="text-4xl font-extrabold text-white">My Food Journal</h1>
            <p className="text-slate-400 text-sm mt-1">Record your meal experiences, emotional states, ratings, and memories.</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-6 py-3 rounded-full flex items-center gap-2 transition-all shadow-lg"
          >
            <Plus size={20} /> Log a Meal
          </button>
        </div>

        {/* FOOD TIME MACHINE */}
        {timeMachine && (
          <div className="bg-gradient-to-r from-purple-900/40 via-indigo-900/30 to-slate-900 border border-purple-500/20 rounded-3xl p-6">
            <div className="flex items-center gap-2 text-purple-400 mb-4">
              <History size={24} />
              <h3 className="text-xl font-bold text-white">Food Time Machine</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
                <span className="text-xs text-purple-400 font-semibold uppercase">1 Month Ago</span>
                <h4 className="text-lg font-bold text-white mt-1">{timeMachine.one_month_ago?.meal}</h4>
                <p className="text-xs text-slate-400">{timeMachine.one_month_ago?.restaurant}</p>
              </div>

              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
                <span className="text-xs text-emerald-400 font-semibold uppercase">Most Visited</span>
                <h4 className="text-lg font-bold text-white mt-1">{timeMachine.most_visited_restaurant?.name}</h4>
                <p className="text-xs text-slate-400">{timeMachine.most_visited_restaurant?.visits} visits • Favorite: {timeMachine.most_visited_restaurant?.favorite_dish}</p>
              </div>

              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
                <span className="text-xs text-amber-400 font-semibold uppercase">First Saved Dish</span>
                <h4 className="text-lg font-bold text-white mt-1">{timeMachine.first_saved_dish?.name}</h4>
                <p className="text-xs text-slate-400">Saved on {timeMachine.first_saved_dish?.date}</p>
              </div>
            </div>
          </div>
        )}

        {/* JOURNAL LIST & INSIGHTS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* ENTRIES LIST */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Calendar className="text-emerald-400" size={20} /> Journal Entries ({entries.length})
            </h3>

            {entries.map(entry => (
              <div key={entry.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 hover:border-slate-700 transition-all">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xl font-bold text-white">{entry.meal_name}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">{entry.restaurant_name} • {entry.logged_date}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="bg-slate-800 px-3 py-1 rounded-full text-xs font-medium text-emerald-400 border border-slate-700">
                      {entry.mood}
                    </span>
                    <span className="bg-amber-500/10 text-amber-400 px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <Star size={12} fill="currentColor" /> {entry.rating}
                    </span>
                  </div>
                </div>

                {entry.photo_url && (
                  <div className="h-48 w-full rounded-xl overflow-hidden border border-slate-800">
                    <img src={entry.photo_url} alt={entry.meal_name} className="w-full h-full object-cover" />
                  </div>
                )}

                {entry.notes && (
                  <p className="text-slate-300 text-sm bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/60 italic">
                    "{entry.notes}"
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* AI JOURNAL INSIGHTS */}
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="text-purple-400" size={20} /> AI Journal Insights
              </h3>
              <div className="space-y-3">
                {aiInsights.map((insight, idx) => (
                  <div key={idx} className="bg-slate-800/40 border border-slate-700/40 rounded-xl p-3.5 text-xs text-slate-300 flex items-start gap-2.5">
                    <CheckCircle size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>{insight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* LOG MEAL MODAL */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-4">
              <h3 className="text-xl font-bold text-white">Log New Meal</h3>
              <form onSubmit={handleAddEntry} className="space-y-4 text-sm">
                <div>
                  <label className="block text-slate-400 mb-1">Meal / Dish Name *</label>
                  <input
                    type="text"
                    required
                    value={mealName}
                    onChange={e => setMealName(e.target.value)}
                    placeholder="e.g. Hyderabadi Dum Biryani"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">Restaurant / Location</label>
                  <input
                    type="text"
                    value={restaurantName}
                    onChange={e => setRestaurantName(e.target.value)}
                    placeholder="e.g. Spice Garden Fine Dine"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1">Mood</label>
                    <select
                      value={mood}
                      onChange={e => setMood(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-emerald-500"
                    >
                      <option>Happy 😊</option>
                      <option>Relaxed 😌</option>
                      <option>Energetic ⚡</option>
                      <option>Tired 😴</option>
                      <option>Stressed 😫</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Rating</label>
                    <select
                      value={rating}
                      onChange={e => setRating(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-emerald-500"
                    >
                      <option value="5.0">5.0 ⭐⭐⭐⭐⭐</option>
                      <option value="4.5">4.5 ⭐⭐⭐⭐✨</option>
                      <option value="4.0">4.0 ⭐⭐⭐⭐</option>
                      <option value="3.5">3.5 ⭐⭐⭐✨</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">Notes / Memories</label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    placeholder="Very delicious, well spiced..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-emerald-500 resize-none"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-3 rounded-xl transition-all"
                  >
                    Save Log
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold px-4 py-3 rounded-xl transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
