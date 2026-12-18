import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  CartesianGrid
} from 'recharts';
import { History, Sparkles, TrendingUp, Flame, Award } from 'lucide-react';

const EMOTION_DATA = [
  { emotion: 'Stressed', count: 18, color: '#f59e0b' },
  { emotion: 'Exhausted', count: 14, color: '#6366f1' },
  { emotion: 'Sad', count: 9, color: '#38bdf8' },
  { emotion: 'Energetic', count: 22, color: '#10b981' },
  { emotion: 'Focused', count: 16, color: '#06b6d4' },
  { emotion: 'Joyful', count: 12, color: '#ec4899' },
];

const WEEKLY_INTENSITY_DATA = [
  { day: 'Mon', intensity: 78 },
  { day: 'Tue', intensity: 85 },
  { day: 'Wed', intensity: 62 },
  { day: 'Thu', intensity: 70 },
  { day: 'Fri', intensity: 90 },
  { day: 'Sat', intensity: 45 },
  { day: 'Sun', intensity: 50 },
];

export const MoodJourney: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-2">
            <History className="w-3.5 h-3.5 text-indigo-400" />
            <span>Biometric Analytics & Historical Trends</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-100">
            Your Mood & Culinary Journey
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Data insights, emotional frequency patterns, and top nutritional pairings logged over time.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-emerald-400 flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-500 fill-current animate-pulse" />
            <span>7-Day Log Streak</span>
          </div>
          <div className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-200">
            91 Total Analysis Queries
          </div>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Emotion Distribution Bar Chart */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            Most Frequently Logged Emotional States
          </h3>
          <p className="text-xs text-slate-400">Total occurrences over past 30 logs</p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={EMOTION_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="emotion" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                />
                <Bar dataKey="count" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Intensity Line Chart */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            Weekly Mood Intensity Trend (%)
          </h3>
          <p className="text-xs text-slate-400">Average intensity scores across days</p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={WEEKLY_INTENSITY_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                />
                <Line type="monotone" dataKey="intensity" stroke="#f59e0b" strokeWidth={3} dot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Top Food Pairings Table */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
          <Award className="w-4 h-4 text-cyan-400" />
          Top Performing Food & Mood Matches
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900 text-slate-400 uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-3">Matched Emotion</th>
                <th className="p-3">Top Recommended Dish</th>
                <th className="p-3">Key Bio-Nutrient</th>
                <th className="p-3">User Satisfaction</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              <tr>
                <td className="p-3 font-semibold text-amber-300">Stressed / Overwhelmed</td>
                <td className="p-3 font-bold text-slate-100">Creamy Pumpkin Soup</td>
                <td className="p-3 text-slate-400">Magnesium & Tryptophan</td>
                <td className="p-3 font-extrabold text-emerald-400">98% Satisfied</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-indigo-300">Exhausted / Low Energy</td>
                <td className="p-3 font-bold text-slate-100">Grilled Salmon Quinoa Bowl</td>
                <td className="p-3 text-slate-400">Omega-3 & Complex Carbs</td>
                <td className="p-3 font-extrabold text-emerald-400">95% Satisfied</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-emerald-300">Energetic / Workout</td>
                <td className="p-3 font-bold text-slate-100">Spicy Tofu Stir-Fry</td>
                <td className="p-3 text-slate-400">High Lean Protein</td>
                <td className="p-3 font-extrabold text-emerald-400">99% Satisfied</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-sky-300">Sad / Low Mood</td>
                <td className="p-3 font-bold text-slate-100">Dark Chocolate Avocado Mousse</td>
                <td className="p-3 text-slate-400">70%+ Cacao Polyphenols</td>
                <td className="p-3 font-extrabold text-emerald-400">97% Satisfied</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
