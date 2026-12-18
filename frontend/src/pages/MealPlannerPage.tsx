import React, { useState } from 'react';
import { Calendar, Sparkles, RefreshCw, ShoppingBag, CheckCircle } from 'lucide-react';

interface DayPlan {
  day: string;
  moodTarget: string;
  emoji: string;
  breakfast: string;
  lunch: string;
  dinner: string;
  snack: string;
  calories: number;
}

const INITIAL_PLAN: DayPlan[] = [
  {
    day: 'Monday',
    moodTarget: 'Deep Focus & Mental Energy',
    emoji: '🧠',
    breakfast: 'Berry Acai Power Bowl with Granola',
    lunch: 'Grilled Salmon Quinoa Power Bowl',
    dinner: 'Wild Mushroom Risotto with Truffle Oil',
    snack: 'Dark Chocolate Avocado Mousse',
    calories: 1950
  },
  {
    day: 'Tuesday',
    moodTarget: 'High Stress Recovery',
    emoji: '😫',
    breakfast: 'Avocado Toast with Poached Eggs',
    lunch: 'Creamy Pumpkin Soup with Crusty Sourdough',
    dinner: 'Truffle Mac and Cheese with Herbs',
    snack: 'Warm Chamomile Herbal Tea & Almonds',
    calories: 2100
  },
  {
    day: 'Wednesday',
    moodTarget: 'Workout & High Physical Stamina',
    emoji: '🚀',
    breakfast: 'Protein Peanut Butter Banana Smoothie',
    lunch: 'Spicy Tofu Stir-Fry with Brown Rice',
    dinner: 'Grilled Salmon & Roasted Sweet Potato',
    snack: 'Greek Yogurt with Honey & Walnuts',
    calories: 2250
  },
  {
    day: 'Thursday',
    moodTarget: 'Restorative Calm & Balance',
    emoji: '⚡',
    breakfast: 'Warm Oatmeal with Blueberries & Flaxseed',
    lunch: 'Mediterranean Chickpea Salad',
    dinner: 'Creamy Mushroom Pasta with Garlic Spinach',
    snack: 'Green Tea & Roasted Cashews',
    calories: 1850
  },
  {
    day: 'Friday',
    moodTarget: 'Celebration & Comfort',
    emoji: '🎉',
    breakfast: 'Fluffy Pancakes with Maple & Fresh Berries',
    lunch: 'Artisanal Margherita Pizza with Fresh Basil',
    dinner: 'Thai Green Curry with Jasmine Rice',
    snack: 'Matcha Green Tea Latte',
    calories: 2300
  },
  {
    day: 'Saturday',
    moodTarget: 'Cozy Relaxation',
    emoji: '🍲',
    breakfast: 'French Toast with Cinnamon & Caramelized Apples',
    lunch: 'Classic Tomato Soup & Grilled Cheese',
    dinner: 'Slow-Cooked Beef Stew with Root Vegetables',
    snack: 'Hot Cocoa with Dark Chocolate',
    calories: 2200
  },
  {
    day: 'Sunday',
    moodTarget: 'Detox & Reset for the Week',
    emoji: '🌿',
    breakfast: 'Green Detox Smoothie Bowl with Chia Seeds',
    lunch: 'Lentil & Kale Soup with Lemon',
    dinner: 'Steamed Fish with Ginger & Bok Choy',
    snack: 'Fresh Apple Slices with Almond Butter',
    calories: 1750
  }
];

export const MealPlannerPage: React.FC = () => {
  const [plan, setPlan] = useState<DayPlan[]>(INITIAL_PLAN);
  const [selectedDay, setSelectedDay] = useState<string>('Monday');
  const [showGroceryModal, setShowGroceryModal] = useState(false);

  const activeDayPlan = plan.find(p => p.day === selectedDay) || plan[0];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-2">
            <Calendar className="w-3.5 h-3.5 text-amber-400" />
            <span>Weekly Mood-Adaptive Meal Planner</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-100">
            7-Day Emotional & Culinary Schedule
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Pre-planned nutritional meals aligned with your expected weekly work, stress, and recovery cycles.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowGroceryModal(true)}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-emerald-300 border border-emerald-500/30 flex items-center gap-2 transition-all"
          >
            <ShoppingBag className="w-4 h-4 text-emerald-400" />
            <span>Generate Grocery List</span>
          </button>
        </div>
      </div>

      {/* Day Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {plan.map((p) => {
          const isSelected = selectedDay === p.day;
          return (
            <button
              key={p.day}
              onClick={() => setSelectedDay(p.day)}
              className={`px-4 py-3 rounded-2xl text-xs font-extrabold transition-all shrink-0 flex items-center gap-2 border ${
                isSelected
                  ? 'bg-slate-800 text-emerald-400 border-emerald-500 ring-2 ring-emerald-500/30 shadow-lg'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
            >
              <span className="text-base">{p.emoji}</span>
              <span>{p.day}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Day View Card */}
      <div className="glass-panel p-8 rounded-3xl border border-slate-800 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              {activeDayPlan.day} Goal
            </span>
            <h2 className="text-xl font-extrabold text-slate-100 flex items-center gap-2 mt-1">
              <span>{activeDayPlan.emoji}</span>
              <span>{activeDayPlan.moodTarget}</span>
            </h2>
          </div>

          <div className="text-right">
            <span className="text-xs text-slate-400 block">Est. Daily Caloric Intake</span>
            <span className="text-lg font-black text-amber-400">{activeDayPlan.calories} kcal</span>
          </div>
        </div>

        {/* 4 Meal Slots Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Breakfast */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
              🌅 Breakfast
            </span>
            <h4 className="text-sm font-bold text-slate-100">{activeDayPlan.breakfast}</h4>
            <span className="inline-block px-2 py-0.5 rounded text-[10px] bg-slate-800 text-emerald-300 font-medium">
              Serotonin Boost
            </span>
          </div>

          {/* Lunch */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
              ☀️ Lunch
            </span>
            <h4 className="text-sm font-bold text-slate-100">{activeDayPlan.lunch}</h4>
            <span className="inline-block px-2 py-0.5 rounded text-[10px] bg-slate-800 text-cyan-300 font-medium">
              Sustained Energy
            </span>
          </div>

          {/* Dinner */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
              🌙 Dinner
            </span>
            <h4 className="text-sm font-bold text-slate-100">{activeDayPlan.dinner}</h4>
            <span className="inline-block px-2 py-0.5 rounded text-[10px] bg-slate-800 text-amber-300 font-medium">
              Relaxation & Sleep
            </span>
          </div>

          {/* Snack */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
              🍵 Mood Snack
            </span>
            <h4 className="text-sm font-bold text-slate-100">{activeDayPlan.snack}</h4>
            <span className="inline-block px-2 py-0.5 rounded text-[10px] bg-slate-800 text-indigo-300 font-medium">
              Magnesium & Antioxidants
            </span>
          </div>

        </div>
      </div>

      {/* Grocery Modal */}
      {showGroceryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="glass-panel w-full max-w-md rounded-2xl border border-slate-700 p-6 space-y-4 relative shadow-2xl">
            <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-emerald-400" /> Auto-Generated Grocery List
            </h3>
            <p className="text-xs text-slate-400">
              Ingredients required for your 7-day mood-balanced plan:
            </p>

            <ul className="space-y-1.5 text-xs text-slate-300 max-h-60 overflow-y-auto pr-2">
              <li className="flex items-center gap-2">✓ 1x Fresh Atlantic Salmon Fillet</li>
              <li className="flex items-center gap-2">✓ 2x Hass Avocados & Sourdough Bread</li>
              <li className="flex items-center gap-2">✓ 1x Dark Chocolate (70%+ Cacao)</li>
              <li className="flex items-center gap-2">✓ 1x Rolled Oats & Organic Blueberries</li>
              <li className="flex items-center gap-2">✓ 1x Greek Yogurt & Wild Honey</li>
              <li className="flex items-center gap-2">✓ 1x Tofu & Fresh Spinach</li>
              <li className="flex items-center gap-2">✓ 1x Chamomile Tea & Almonds</li>
            </ul>

            <button
              onClick={() => setShowGroceryModal(false)}
              className="w-full py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400"
            >
              Done / Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
