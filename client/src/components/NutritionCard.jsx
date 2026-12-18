import React from 'react';
import { Flame, Dumbbell, Wheat, Activity } from 'lucide-react';

export default function NutritionCard({ calories, protein, carbohydrates, fats, notes }) {
  const macros = [
    { label: 'Calories', value: `${calories} kcal`, icon: Flame, color: 'text-orange-500 bg-orange-100 dark:bg-orange-950/40', pct: Math.min(100, (calories / 800) * 100) },
    { label: 'Protein', value: `${protein}g`, icon: Dumbbell, color: 'text-emerald-500 bg-emerald-100 dark:bg-emerald-950/40', pct: Math.min(100, (protein / 40) * 100) },
    { label: 'Carbs', value: `${carbohydrates}g`, icon: Wheat, color: 'text-amber-500 bg-amber-100 dark:bg-amber-950/40', pct: Math.min(100, (carbohydrates / 100) * 100) },
    { label: 'Fats', value: `${fats}g`, icon: Activity, color: 'text-rose-500 bg-rose-100 dark:bg-rose-950/40', pct: Math.min(100, (fats / 40) * 100) },
  ];

  return (
    <div className="glass-panel p-6 rounded-3xl space-y-6">
      <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100 flex items-center space-x-2">
        <span>Nutritional Macro Breakdown</span>
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {macros.map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.label} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200/50 dark:border-zinc-700/50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-500">{m.label}</span>
                <div className={`p-2 rounded-xl ${m.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="text-xl font-black text-zinc-900 dark:text-zinc-100">{m.value}</div>
              <div className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
                <div className="h-full bg-brand-500 rounded-full" style={{ width: `${m.pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      {notes && (
        <div className="p-4 rounded-2xl bg-brand-50/60 dark:bg-brand-950/30 border border-brand-200/40 text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <span className="font-bold text-brand-600 dark:text-brand-400">Nutritional Benefit: </span>
          {notes}
        </div>
      )}
    </div>
  );
}
