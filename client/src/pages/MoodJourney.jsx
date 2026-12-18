import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { Activity, Sparkles, TrendingUp, Calendar } from 'lucide-react';

const COLORS = ['#f97316', '#10b981', '#fb923c', '#8b5cf6', '#3b82f6', '#ec4899', '#eab308'];

export default function MoodJourney() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAnalytics() {
      try {
        const res = await api.getMoodJourneyAnalytics();
        setData(res.data);
      } catch (err) {
        console.error('Error loading analytics:', err);
      } finally {
        setLoading(false);
      }
    }
    loadAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <LoadingSkeleton count={3} />
      </div>
    );
  }

  const { mood_frequency = [], category_breakdown = [], timeline = [] } = data || {};

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-bold uppercase tracking-wider">
          <Activity className="w-4 h-4" />
          <span>Interactive Journey</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-zinc-100">
          Your Mood to Food Journey
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
          Visualize your emotional trends, culinary preferences, and recommendation timeline over time.
        </p>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Mood Frequency Chart */}
        <div className="glass-panel p-8 rounded-3xl space-y-4">
          <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100 flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-brand-500" />
            <span>Mood Frequency Trends</span>
          </h3>
          {mood_frequency.length > 0 ? (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={mood_frequency}
                    dataKey="count"
                    nameKey="detected_mood"
                    cx="50%"
                    cy="50%"
                    outerRadius={85}
                    label={({ detected_mood, count }) => `${detected_mood} (${count})`}
                  >
                    {mood_frequency.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="text-xs text-zinc-400 py-12 text-center">No mood history logged yet.</p>
          )}
        </div>

        {/* Food Category Preference Chart */}
        <div className="glass-panel p-8 rounded-3xl space-y-4">
          <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100 flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-emerald-500" />
            <span>Top Food Categories</span>
          </h3>
          {category_breakdown.length > 0 ? (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={category_breakdown}>
                  <XAxis dataKey="category" stroke="#888888" fontSize={11} />
                  <YAxis stroke="#888888" fontSize={11} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#f97316" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="text-xs text-zinc-400 py-12 text-center">No category statistics available yet.</p>
          )}
        </div>

      </div>

      {/* Timeline Section */}
      <div className="glass-panel p-8 rounded-3xl space-y-6">
        <h3 className="font-bold text-xl text-zinc-900 dark:text-zinc-100 flex items-center space-x-2">
          <Calendar className="w-5 h-5 text-amber-500" />
          <span>Recent Mood & Food Timeline</span>
        </h3>

        {timeline.length > 0 ? (
          <div className="space-y-4">
            {timeline.map((item) => (
              <div key={item.mood_id} className="glass-card p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-brand-100 dark:bg-brand-950/50 text-brand-600 dark:text-brand-400 font-bold text-xs uppercase">
                      {item.detected_mood}
                    </span>
                    <span className="text-xs text-zinc-400">({item.confidence_score}% Confidence)</span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1 font-medium">
                    Input: “{item.raw_input}”
                  </p>
                </div>

                {item.top_recommended_food && (
                  <div className="text-xs text-right">
                    <span className="text-zinc-400 block">Top Recommendation</span>
                    <span className="font-bold text-zinc-800 dark:text-zinc-200">{item.top_recommended_food}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-zinc-400 py-6 text-center">Start analyzing your mood to populate your timeline.</p>
        )}
      </div>

    </div>
  );
}
