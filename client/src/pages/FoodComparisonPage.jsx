import React, { useState } from 'react';
import { ArrowLeftRight, Check, Star, Flame, DollarSign, Sparkles } from 'lucide-react';

export default function FoodComparisonPage() {
  const [dishA] = useState({
    name: 'Special Ghee Roast Dosa',
    restaurant: 'Sri Annapoorna Comforts',
    price: 180,
    rating: 4.8,
    distance: 1.8,
    calories: 380,
    cuisine: 'South Indian',
    match_score: 95
  });

  const [dishB] = useState({
    name: 'Creamy Paneer Butter Masala',
    restaurant: 'Spice Garden Fine Dine',
    price: 320,
    rating: 4.7,
    distance: 2.4,
    calories: 560,
    cuisine: 'North Indian',
    match_score: 88
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 text-xs font-black uppercase tracking-wider">
          <ArrowLeftRight className="w-4 h-4" />
          <span>Dish Comparison Tool</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
          Compare Culinary Options Side-by-Side ⚖️
        </h1>
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Dish A */}
        <div className="glass-card p-6 rounded-3xl border-2 border-orange-500 shadow-xl space-y-4">
          <span className="px-3 py-1 rounded-full bg-orange-500 text-white font-black text-xs uppercase">
            Option 1 — {dishA.match_score}% Match
          </span>
          <h3 className="text-2xl font-black text-zinc-900 dark:text-white">{dishA.name}</h3>
          <p className="text-xs text-orange-600 dark:text-orange-400 font-extrabold">{dishA.restaurant}</p>

          <div className="space-y-3 text-xs font-bold pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex justify-between">
              <span className="text-zinc-500">Price:</span>
              <span className="text-zinc-900 dark:text-white">₹{dishA.price}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">Rating:</span>
              <span className="text-amber-500">⭐ {dishA.rating}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">Distance:</span>
              <span>📍 {dishA.distance} km</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">Calories:</span>
              <span>🔥 {dishA.calories} kcal</span>
            </div>
          </div>
        </div>

        {/* Dish B */}
        <div className="glass-card p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl space-y-4">
          <span className="px-3 py-1 rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-black text-xs uppercase">
            Option 2 — {dishB.match_score}% Match
          </span>
          <h3 className="text-2xl font-black text-zinc-900 dark:text-white">{dishB.name}</h3>
          <p className="text-xs text-orange-600 dark:text-orange-400 font-extrabold">{dishB.restaurant}</p>

          <div className="space-y-3 text-xs font-bold pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex justify-between">
              <span className="text-zinc-500">Price:</span>
              <span className="text-zinc-900 dark:text-white">₹{dishB.price}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">Rating:</span>
              <span className="text-amber-500">⭐ {dishB.rating}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">Distance:</span>
              <span>📍 {dishB.distance} km</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">Calories:</span>
              <span>🔥 {dishB.calories} kcal</span>
            </div>
          </div>
        </div>
      </div>

      {/* Side-by-Side Comparison Spec Table */}
      <div className="glass-card p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl overflow-x-auto space-y-4">
        <h3 className="text-xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-orange-500" />
          Side-by-Side Analytical Comparison
        </h3>

        <table className="w-full text-left text-sm font-semibold border-collapse">
          <thead>
            <tr className="border-b border-zinc-200 dark:border-zinc-800 text-xs font-black uppercase text-zinc-400">
              <th className="py-3 px-4">Feature</th>
              <th className="py-3 px-4 text-orange-600 dark:text-orange-400">{dishA.restaurant} ({dishA.name})</th>
              <th className="py-3 px-4 text-brand-600 dark:text-brand-400">{dishB.restaurant} ({dishB.name})</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800/60">
            <tr>
              <td className="py-3 px-4 font-bold text-zinc-500">Distance</td>
              <td className="py-3 px-4">{dishA.distance} km</td>
              <td className="py-3 px-4">{dishB.distance} km</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-bold text-zinc-500">Rating</td>
              <td className="py-3 px-4 text-amber-500 font-bold">⭐ {dishA.rating}</td>
              <td className="py-3 px-4 text-amber-500 font-bold">⭐ {dishB.rating}</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-bold text-zinc-500">Price</td>
              <td className="py-3 px-4 font-black">₹{dishA.price}</td>
              <td className="py-3 px-4 font-black">₹{dishB.price}</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-bold text-zinc-500">Cuisine</td>
              <td className="py-3 px-4">{dishA.cuisine}</td>
              <td className="py-3 px-4">{dishB.cuisine}</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-bold text-zinc-500">Personalized Match</td>
              <td className="py-3 px-4 font-black text-emerald-500">{dishA.match_score}% Match</td>
              <td className="py-3 px-4 font-black text-emerald-500">{dishB.match_score}% Match</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-bold text-zinc-500">Table Status</td>
              <td className="py-3 px-4 text-emerald-500 font-bold">🟢 Tables Available</td>
              <td className="py-3 px-4 text-amber-500 font-bold">🟡 Few Tables Left</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Smart Food Swap Widget */}
      <div className="bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-transparent p-6 rounded-3xl border border-emerald-500/30 space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-emerald-500" />
          <h3 className="font-black text-xl text-zinc-900 dark:text-white">Smart Food Swap Suggestions</h3>
        </div>
        <p className="text-xs text-zinc-500">If you prefer a healthier or milder option matching your preferences:</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-emerald-500/30 shadow space-y-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600">Milder Alternative</span>
            <h4 className="font-bold text-base text-zinc-900 dark:text-white">Steamed Paneer Idli & Coconut Chutney</h4>
            <p className="text-xs text-zinc-500">Saves ~120 calories and provides gentle digestive comfort.</p>
            <span className="text-xs font-black text-emerald-600 block">₹140</span>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-emerald-500/30 shadow space-y-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-teal-600">Health-Conscious Swap</span>
            <h4 className="font-bold text-base text-zinc-900 dark:text-white">Grilled Tofu & Mushroom Salad</h4>
            <p className="text-xs text-zinc-500">High lean protein with zero saturated fats.</p>
            <span className="text-xs font-black text-teal-600 block">₹210</span>
          </div>
        </div>

        <p className="text-[10px] text-zinc-400 italic pt-2">
          Please verify ingredients directly with the restaurant for strict medical allergies or dietary restrictions.
        </p>
      </div>

    </div>
  );
}
