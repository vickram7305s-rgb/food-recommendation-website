import React, { useState } from 'react';
import { Activity, Flame, Droplet, Heart, Sparkles, Plus, CheckCircle2, TrendingUp, BarChart2, ShieldCheck, Zap } from 'lucide-react';

export default function HealthTrackerPage() {
  const [waterGlasses, setWaterGlasses] = useState(6);
  const [dailyCalorieTarget, setDailyCalorieTarget] = useState(2100);

  // Logged meals today
  const [meals, setMeals] = useState([
    { id: 1, type: 'Breakfast', name: 'Avocado Toast with Poached Eggs', calories: 420, protein: 22, carbs: 34, fats: 18 },
    { id: 2, type: 'Lunch', name: 'Grilled Chicken Caesar Salad Bowl', calories: 530, protein: 44, carbs: 22, fats: 24 },
    { id: 3, type: 'Snack', name: 'Greek Yoghurt with Honey & Almonds', calories: 210, protein: 15, carbs: 18, fats: 8 }
  ]);

  const [newMealName, setNewMealName] = useState('');
  const [newMealType, setNewMealType] = useState('Dinner');
  const [newMealCalories, setNewMealCalories] = useState('');
  const [newMealProtein, setNewMealProtein] = useState('');
  const [newMealCarbs, setNewMealCarbs] = useState('');
  const [newMealFats, setNewMealFats] = useState('');

  // Daily Totals
  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = meals.reduce((sum, m) => sum + m.protein, 0);
  const totalCarbs = meals.reduce((sum, m) => sum + m.carbs, 0);
  const totalFats = meals.reduce((sum, m) => sum + m.fats, 0);

  // Targets
  const targetProtein = 140;
  const targetCarbs = 220;
  const targetFats = 65;

  const handleAddMeal = (e) => {
    e.preventDefault();
    if (newMealName.trim() && newMealCalories) {
      setMeals([
        ...meals,
        {
          id: Date.now(),
          type: newMealType,
          name: newMealName.trim(),
          calories: Number(newMealCalories) || 0,
          protein: Number(newMealProtein) || 0,
          carbs: Number(newMealCarbs) || 0,
          fats: Number(newMealFats) || 0
        }
      ]);
      setNewMealName('');
      setNewMealCalories('');
      setNewMealProtein('');
      setNewMealCarbs('');
      setNewMealFats('');
    }
  };

  const caloriePct = Math.min(100, Math.round((totalCalories / dailyCalorieTarget) * 100));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
          <Activity className="w-4 h-4" />
          <span>AI Health & Nutrition Intelligence</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-zinc-100">
          Macro & Health Radar
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
          Track daily calories, macronutrient balance, water hydration, and AI mood-to-health correlation insights.
        </p>
      </div>

      {/* Top Overview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Calorie Dial Card */}
        <div className="md:col-span-6 lg:col-span-5 glass-card p-6 sm:p-8 rounded-3xl space-y-6 flex flex-col justify-between border border-emerald-500/20">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100 flex items-center space-x-2">
              <Flame className="w-5 h-5 text-orange-500" />
              <span>Daily Calorie Budget</span>
            </h3>
            <span className="text-xs font-bold text-zinc-400">Target: {dailyCalorieTarget} kcal</span>
          </div>

          <div className="relative flex flex-col items-center justify-center py-4">
            <div className="w-44 h-44 rounded-full border-8 border-zinc-100 dark:border-zinc-800 flex flex-col items-center justify-center relative shadow-inner">
              <div
                className="absolute inset-0 rounded-full border-8 border-brand-500 border-t-transparent border-r-transparent transition-all duration-1000"
                style={{ transform: `rotate(${caloriePct * 3.6}deg)` }}
              />
              <span className="text-3xl font-black text-zinc-900 dark:text-zinc-100">{totalCalories}</span>
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">kcal Eaten</span>
              <span className="text-[11px] font-semibold text-emerald-500 mt-1">
                {dailyCalorieTarget - totalCalories > 0 ? `${dailyCalorieTarget - totalCalories} kcal remaining` : 'Target Met!'}
              </span>
            </div>
          </div>

          <div className="flex justify-between items-center text-xs text-zinc-500 pt-2 border-t border-zinc-100 dark:border-zinc-800">
            <span>Burned via Activity: <strong>320 kcal</strong></span>
            <span>Net Calories: <strong>{totalCalories - 320} kcal</strong></span>
          </div>
        </div>

        {/* Macro Progress Bars Card */}
        <div className="md:col-span-6 lg:col-span-7 glass-panel p-6 sm:p-8 rounded-3xl space-y-6 flex flex-col justify-between">
          <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100 flex items-center space-x-2">
            <BarChart2 className="w-5 h-5 text-emerald-500" />
            <span>Macronutrient Breakdown</span>
          </h3>

          <div className="space-y-5">
            {/* Protein */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-blue-600 dark:text-blue-400">Protein</span>
                <span className="text-zinc-700 dark:text-zinc-300">{totalProtein}g / {targetProtein}g</span>
              </div>
              <div className="h-3 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: `${Math.min(100, (totalProtein / targetProtein) * 100)}%` }} />
              </div>
            </div>

            {/* Carbs */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-amber-600 dark:text-amber-400">Carbohydrates</span>
                <span className="text-zinc-700 dark:text-zinc-300">{totalCarbs}g / {targetCarbs}g</span>
              </div>
              <div className="h-3 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                <div className="h-full bg-amber-500 transition-all duration-500" style={{ width: `${Math.min(100, (totalCarbs / targetCarbs) * 100)}%` }} />
              </div>
            </div>

            {/* Fats */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-purple-600 dark:text-purple-400">Healthy Fats</span>
                <span className="text-zinc-700 dark:text-zinc-300">{totalFats}g / {targetFats}g</span>
              </div>
              <div className="h-3 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                <div className="h-full bg-purple-500 transition-all duration-500" style={{ width: `${Math.min(100, (totalFats / targetFats) * 100)}%` }} />
              </div>
            </div>
          </div>

          {/* Hydration Tracker */}
          <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <Droplet className="w-6 h-6 text-blue-500 fill-blue-500" />
              <div>
                <p className="text-xs font-bold text-blue-900 dark:text-blue-200">Daily Hydration Goal</p>
                <p className="text-[11px] text-blue-700 dark:text-blue-300">{waterGlasses} Glasses (1.5L / 2.5L Target)</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setWaterGlasses(Math.max(0, waterGlasses - 1))}
                className="w-8 h-8 rounded-xl bg-white dark:bg-zinc-800 font-bold text-blue-600 text-sm shadow-sm"
              >
                -
              </button>
              <button
                onClick={() => setWaterGlasses(waterGlasses + 1)}
                className="w-8 h-8 rounded-xl bg-blue-500 font-bold text-white text-sm shadow-md"
              >
                +
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* AI Health & Mood Correlation Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white space-y-3 shadow-xl">
        <div className="flex items-center space-x-2 text-emerald-200 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>Milo AI Health Correlation Insight</span>
        </div>
        <h3 className="text-xl font-bold">High Protein & Hydration Boosted Your Mood Energy +24%!</h3>
        <p className="text-xs text-emerald-100 max-w-2xl leading-relaxed">
          Based on your last 7 days of mood journal logs and macro intake, days where you consume over 75g protein before 2 PM resulted in zero afternoon energy dips and higher happiness scores. Keep up the clean eating!
        </p>
      </div>

      {/* Log Meal Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Log Meal Form */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 rounded-3xl space-y-4">
            <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100 flex items-center space-x-2">
              <Plus className="w-5 h-5 text-emerald-500" />
              <span>Log New Meal</span>
            </h3>

            <form onSubmit={handleAddMeal} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400">Meal Type</label>
                <select
                  value={newMealType}
                  onChange={(e) => setNewMealType(e.target.value)}
                  className="w-full mt-1 p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-semibold"
                >
                  <option value="Breakfast">Breakfast 🌅</option>
                  <option value="Lunch">Lunch ☀️</option>
                  <option value="Dinner">Dinner 🌙</option>
                  <option value="Snack">Snack 🍎</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400">Food / Dish Name</label>
                <input
                  type="text"
                  value={newMealName}
                  onChange={(e) => setNewMealName(e.target.value)}
                  placeholder="e.g. Grilled Salmon with Asparagus"
                  className="w-full mt-1 p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400">Calories (kcal)</label>
                  <input
                    type="number"
                    value={newMealCalories}
                    onChange={(e) => setNewMealCalories(e.target.value)}
                    placeholder="450"
                    className="w-full mt-1 p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400">Protein (g)</label>
                  <input
                    type="number"
                    value={newMealProtein}
                    onChange={(e) => setNewMealProtein(e.target.value)}
                    placeholder="35"
                    className="w-full mt-1 p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400">Carbs (g)</label>
                  <input
                    type="number"
                    value={newMealCarbs}
                    onChange={(e) => setNewMealCarbs(e.target.value)}
                    placeholder="40"
                    className="w-full mt-1 p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400">Fats (g)</label>
                  <input
                    type="number"
                    value={newMealFats}
                    onChange={(e) => setNewMealFats(e.target.value)}
                    placeholder="15"
                    className="w-full mt-1 p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/25"
              >
                Log Meal Entry
              </button>
            </form>
          </div>
        </div>

        {/* Logged Meals History */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100">Today's Logged Meals ({meals.length})</h3>
          
          <div className="space-y-3">
            {meals.map((meal) => (
              <div key={meal.id} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-700/60 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
                    {meal.type}
                  </span>
                  <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 mt-1">{meal.name}</h4>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    Protein: {meal.protein}g • Carbs: {meal.carbs}g • Fats: {meal.fats}g
                  </p>
                </div>

                <div className="text-right">
                  <span className="font-mono font-black text-base text-brand-500">{meal.calories}</span>
                  <span className="text-[10px] text-zinc-400 block font-bold">kcal</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
