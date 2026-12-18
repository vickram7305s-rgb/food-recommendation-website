import React, { useState, useEffect } from 'react';
import { Dna, Flame, Sparkles, Heart, DollarSign, MapPin, RefreshCw, CheckCircle, Info } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

export default function FoodDNAPage() {
  const [dnaData, setDnaData] = useState(null);
  const [memoryInsights, setMemoryInsights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/food-dna')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setDnaData(data.food_dna);
          setMemoryInsights(data.memory_insights || []);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="flex items-center gap-3 text-emerald-400">
          <RefreshCw className="animate-spin" size={28} />
          <span className="font-semibold text-lg">Decoding Your Food DNA...</span>
        </div>
      </div>
    );
  }

  const cuisinesBreakdown = dnaData?.cuisines_breakdown || {
    'South Indian': 32,
    'Chinese': 21,
    'Fast Food': 18,
    'Italian': 15,
    'Desserts': 14
  };

  const chartData = Object.entries(cuisinesBreakdown).map(([name, value]) => ({
    name,
    value
  }));

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6'];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* HEADER */}
        <div className="bg-gradient-to-r from-emerald-900/40 via-teal-900/30 to-slate-900 border border-emerald-500/20 rounded-3xl p-8 backdrop-blur-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Dna size={220} className="text-emerald-400 animate-pulse" />
          </div>
          <div className="flex items-center gap-3 text-emerald-400 mb-2">
            <Dna size={32} />
            <span className="text-sm font-semibold uppercase tracking-wider">AI Personalization Engine</span>
          </div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight">My Food DNA</h1>
          <p className="text-slate-300 mt-2 max-w-2xl text-lg">
            Your unique culinary blueprint learned continuously from your mood choices, spice tolerance, budget preferences, and dining habits.
          </p>
        </div>

        {/* MAIN DNA GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500/40 transition-all">
            <div className="flex items-center gap-3 text-amber-400 mb-3">
              <Flame size={24} />
              <h3 className="font-semibold text-white">Spice Tolerance</h3>
            </div>
            <p className="text-2xl font-bold text-slate-100">{dnaData?.spice_tolerance || '🌶️🌶️🌶️ (High)'}</p>
            <p className="text-xs text-slate-400 mt-2">Prefers bold aromatic heat & chili levels.</p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-pink-500/40 transition-all">
            <div className="flex items-center gap-3 text-pink-400 mb-3">
              <Heart size={24} />
              <h3 className="font-semibold text-white">Taste Profile</h3>
            </div>
            <p className="text-2xl font-bold text-slate-100">Sweet & Savory</p>
            <p className="text-xs text-slate-400 mt-2">High preference for rich savory main dishes followed by light desserts.</p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500/40 transition-all">
            <div className="flex items-center gap-3 text-emerald-400 mb-3">
              <DollarSign size={24} />
              <h3 className="font-semibold text-white">Average Spend</h3>
            </div>
            <p className="text-2xl font-bold text-slate-100">₹{dnaData?.avg_budget || 350}</p>
            <p className="text-xs text-slate-400 mt-2">Optimal value per dining order.</p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/40 transition-all">
            <div className="flex items-center gap-3 text-cyan-400 mb-3">
              <MapPin size={24} />
              <h3 className="font-semibold text-white">Preferred Distance</h3>
            </div>
            <p className="text-2xl font-bold text-slate-100">{dnaData?.preferred_distance || 3.2} km</p>
            <p className="text-xs text-slate-400 mt-2">Nearby local delivery & dining circle.</p>
          </div>
        </div>

        {/* CHART & MEMORY SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* CUISINE BREAKDOWN CHART */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 flex flex-col">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Dna className="text-emerald-400" size={22} />
              Cuisine Preference Breakdown
            </h3>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={95}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Visual DNA Progress Bar Breakdown */}
            <div className="mt-4 pt-4 border-t border-slate-800 space-y-2">
              <h4 className="text-xs font-black uppercase text-slate-400">Flavor Frequency DNA</h4>
              {Object.entries(cuisinesBreakdown).map(([cuisine, score]) => (
                <div key={cuisine} className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span>{cuisine}</span>
                    <span className="text-emerald-400">{score}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-500"
                      style={{ width: `${score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI FOOD MEMORY INSIGHTS */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-purple-400 mb-4">
                <Sparkles size={24} />
                <h3 className="text-xl font-bold text-white">AI Food Memory</h3>
              </div>
              <p className="text-slate-400 text-sm mb-6">
                Continuously learning from your meal history, ratings, and skipped recommendations.
              </p>
              <div className="space-y-4">
                {memoryInsights.map((insight, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-slate-800/50 border border-slate-700/50 rounded-xl p-4">
                    <CheckCircle className="text-emerald-400 shrink-0 mt-0.5" size={18} />
                    <p className="text-slate-200 text-sm">{insight}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <Info size={14} /> You have full control over your personalization profile.
              </span>
              <button className="text-emerald-400 hover:underline">Manage Memory Settings</button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
