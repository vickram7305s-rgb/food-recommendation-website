import React, { useState, useEffect } from 'react';
import { Award, CheckCircle, Lock } from 'lucide-react';

export default function FoodAchievementsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/food-brain/achievements')
      .then(res => res.json())
      .then(json => {
        if (json.success) setData(json.data);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white p-8 rounded-3xl shadow-xl mb-8">
        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          Food Streaks & Achievements 4.0
        </span>
        <h1 className="text-3xl font-black">Culinary Achievements & Badges</h1>
        <p className="text-amber-100 text-sm mt-1">Non-addictive positive reinforcement for healthy food choices and exploration.</p>
      </div>

      {loading ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-slate-500 font-medium">Loading badges...</p>
        </div>
      ) : data ? (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex items-center gap-4">
            <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center text-2xl font-bold">
              🔥
            </div>
            <div>
              <span className="text-xs font-bold uppercase text-slate-400">Current Food Logging Streak</span>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">{data.streakDays} Days Active Streak</h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.badges.map((b) => (
              <div key={b.code} className={`bg-white dark:bg-slate-900 border ${b.unlocked ? 'border-amber-400 dark:border-amber-600' : 'border-slate-200 dark:border-slate-800 opacity-60'} rounded-2xl p-6 shadow-sm flex items-start gap-4`}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold ${b.unlocked ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-400'}`}>
                  {b.unlocked ? <Award /> : <Lock />}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">{b.name}</h4>
                  <p className="text-xs text-slate-500 mt-1">{b.desc}</p>
                  <span className={`inline-block mt-2 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${b.unlocked ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-500'}`}>
                    {b.unlocked ? 'Unlocked' : 'In Progress'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
