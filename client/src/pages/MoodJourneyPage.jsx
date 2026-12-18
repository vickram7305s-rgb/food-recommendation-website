import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, Utensils, ArrowRight, Smile, Frown, CheckCircle, RefreshCw } from 'lucide-react';

export default function MoodJourneyPage() {
  const [journeyHistory, setJourneyHistory] = useState([
    {
      id: '1',
      date: 'Monday',
      initialMood: '😔 Stressed',
      foodChosen: 'Hot Schezwan Noodles & Soup',
      restaurant: 'Chinese Wok & Bistro',
      rating: 5,
      postDiningFeedback: 'Much better 😊',
      satisfactionScore: 94
    },
    {
      id: '2',
      date: 'Wednesday',
      initialMood: '😴 Tired',
      foodChosen: 'Special Ghee Roast Dosa',
      restaurant: 'Sri Annapoorna Comforts',
      rating: 5,
      postDiningFeedback: 'Better 😌',
      satisfactionScore: 92
    },
    {
      id: '3',
      date: 'Friday',
      initialMood: '🔥 Excited',
      foodChosen: 'Hyderabadi Chicken Biryani',
      restaurant: 'Grand Spice House',
      rating: 4.8,
      postDiningFeedback: 'Much better 🤩',
      satisfactionScore: 98
    }
  ]);

  const [selectedFeeling, setSelectedFeeling] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleRecordFeedback = (feeling) => {
    setSelectedFeeling(feeling);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-rose-600 via-orange-500 to-amber-500 text-white shadow-2xl space-y-3">
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
          <Heart className="w-4 h-4 text-rose-200" />
          <span>Emotional Dining Transformation</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
          My Emotional Food Journey ❤️
        </h1>
        <p className="text-sm sm:text-base font-semibold text-rose-100 max-w-2xl">
          Track how culinary experiences transform your mood state from <span className="underline font-black">Stressed/Tired</span> to <span className="underline font-black">Relaxed & Energized</span> over time.
        </p>
      </div>

      {/* Post-Dining Reflection Box */}
      <div className="glass-card p-6 rounded-3xl border border-rose-500/30 shadow-lg space-y-4">
        <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-rose-500" />
          How did you feel after your recent meal?
        </h3>
        <p className="text-xs text-slate-500">Your feedback continuously trains our AI Food Brain to select better mood-comfort pairings.</p>

        {submitted ? (
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 font-bold text-sm flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            Thank you! Recorded: "{selectedFeeling}". Your AI Food Brain has been updated.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Much Better 🤩', val: 'Much Better' },
              { label: 'Better 😌', val: 'Better' },
              { label: 'Same 😐', val: 'Same' },
              { label: 'Not Satisfied 😔', val: 'Not Satisfied' }
            ].map(item => (
              <button
                key={item.val}
                onClick={() => handleRecordFeedback(item.val)}
                className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-rose-500 hover:text-white font-bold text-xs transition border border-slate-200 dark:border-slate-700 shadow-sm"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Journey Timeline */}
      <div className="space-y-6">
        <h3 className="text-2xl font-black text-slate-900 dark:text-white">Mood → Food Experience Timeline</h3>

        <div className="space-y-4">
          {journeyHistory.map((item) => (
            <div key={item.id} className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
              
              <div className="flex items-center gap-4">
                <div className="p-4 rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400 text-center font-black">
                  <span className="text-xs uppercase tracking-wider block">{item.date}</span>
                  <span className="text-lg">{item.initialMood}</span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Utensils className="w-4 h-4 text-orange-500" />
                    <h4 className="font-black text-base text-slate-900 dark:text-white">{item.foodChosen}</h4>
                  </div>
                  <p className="text-xs font-bold text-slate-500">{item.restaurant} • ⭐ {item.rating}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-800 pt-4 md:pt-0 md:pl-6">
                <div className="text-center">
                  <span className="text-[10px] font-black uppercase text-slate-400 block">Post-Dining Mood</span>
                  <span className="text-sm font-black text-emerald-500">{item.postDiningFeedback}</span>
                </div>

                <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 font-black text-xs">
                  {item.satisfactionScore}% Comfort Match
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
