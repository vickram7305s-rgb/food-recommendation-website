import React, { useState } from 'react';
import { Package, Calendar, CheckCircle2, RefreshCw, ShieldCheck, Sparkles, Clock, DollarSign, Zap } from 'lucide-react';

export default function MealSubscriptionPage() {
  const [frequency, setFrequency] = useState('Weekly Plan'); // 'Daily' | 'Weekly Plan' | 'Monthly Pass'
  const [selectedTier, setSelectedTier] = useState('fitness');

  const tiers = [
    {
      id: 'fitness',
      name: 'High-Protein Fitness Box 🏋️',
      desc: '140g protein daily, low carb, tailored for active workouts.',
      pricePerMeal: 240,
      badge: '25% Auto Discount',
      meals: ['Grilled Chicken Breast Bowl', 'Egg & Avocado Salad', 'Paneer Tikka Quinoa']
    },
    {
      id: 'keto',
      name: 'Keto & Low-Carb Gourmet 🥑',
      desc: 'Zero refined sugars, healthy fats, avocado & olive oil dressings.',
      pricePerMeal: 260,
      badge: '20% Auto Discount',
      meals: ['Salmon Asparagus Skillet', 'Cheesy Cauliflower Risotto', 'Keto Almond Waffles']
    },
    {
      id: 'office',
      name: 'Office Express Lunch Combo 💼',
      desc: 'Fast 25-min delivery to office desk, light & non-drowsy meals.',
      pricePerMeal: 190,
      badge: 'Best Value',
      meals: ['Paneer Butter Masala & Roti', 'Executive Thali Special', 'Asian Tofu Rice Bowl']
    }
  ];

  const currentTier = tiers.find(t => t.id === selectedTier) || tiers[0];
  const totalMeals = frequency === 'Daily' ? 1 : frequency === 'Weekly Plan' ? 6 : 24;
  const totalPrice = currentTier.pricePerMeal * totalMeals;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
          <Package className="w-4 h-4" />
          <span>Automated Daily & Weekly Meal Subscriptions</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-zinc-100">
          Smart AI Meal Subscription Planner
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
          Never worry about what to eat again. Subscribe to tailored daily or weekly meal delivery plans with automatic savings up to 25% OFF.
        </p>
      </div>

      {/* Frequency Switcher */}
      <div className="flex justify-center">
        <div className="bg-zinc-100 dark:bg-zinc-800 p-1.5 rounded-2xl inline-flex space-x-2">
          {['Daily', 'Weekly Plan', 'Monthly Pass'].map((freq) => (
            <button
              key={freq}
              onClick={() => setFrequency(freq)}
              className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${
                frequency === freq
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                  : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900'
              }`}
            >
              {freq}
            </button>
          ))}
        </div>
      </div>

      {/* Tiers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tiers.map((t) => (
          <div
            key={t.id}
            onClick={() => setSelectedTier(t.id)}
            className={`glass-card p-6 rounded-3xl space-y-4 border transition-all cursor-pointer relative ${
              selectedTier === t.id
                ? 'border-emerald-500 ring-2 ring-emerald-500/50 shadow-2xl scale-105'
                : 'border-zinc-200 dark:border-zinc-800 hover:border-emerald-400'
            }`}
          >
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-wider">
              {t.badge}
            </span>
            <h3 className="font-black text-xl text-zinc-900 dark:text-white mt-1">{t.name}</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">{t.desc}</p>

            <div className="pt-2">
              <span className="text-2xl font-black font-mono text-emerald-500">₹{t.pricePerMeal}</span>
              <span className="text-xs text-zinc-400 font-bold"> / meal</span>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-zinc-100 dark:border-zinc-800">
              <span className="text-[10px] font-bold text-zinc-400 uppercase">Sample Menu Dishes</span>
              {t.meals.map((m, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-xs text-zinc-700 dark:text-zinc-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>{m}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Subscription Summary & Activation */}
      <div className="glass-panel p-8 rounded-3xl max-w-3xl mx-auto space-y-6 border border-emerald-500/30">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Selected Subscription Summary
            </span>
            <h3 className="text-2xl font-black text-zinc-900 dark:text-white mt-1">
              {currentTier.name} ({frequency})
            </h3>
          </div>

          <div className="text-right">
            <span className="text-[10px] font-black uppercase text-zinc-400">Total Price</span>
            <p className="text-3xl font-black font-mono text-emerald-500">₹{totalPrice.toLocaleString()}</p>
            <span className="text-[11px] text-zinc-500 font-bold">{totalMeals} Meals included</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-800 dark:text-emerald-300 flex items-center space-x-3">
          <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
          <span>
            <strong>Flexible Guarantee:</strong> Pause or cancel your meal subscription anytime with 1-click. Unused meals are refunded to your Mood2Food wallet.
          </span>
        </div>

        <button
          onClick={() => alert(`Subscribed to ${currentTier.name} (${frequency}) for ₹${totalPrice}! First meal arrives tomorrow at 1:00 PM.`)}
          className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/25 flex items-center justify-center space-x-2"
        >
          <Zap className="w-4 h-4" />
          <span>Activate Meal Subscription Plan (₹{totalPrice})</span>
        </button>
      </div>

    </div>
  );
}
