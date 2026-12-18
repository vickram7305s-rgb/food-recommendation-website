import React, { useState } from 'react';
import { Food } from '../types';
import { Clock, Flame, Star, ChevronRight, X, ShieldAlert, BookOpen } from 'lucide-react';

interface FoodCardProps {
  food: Food;
  badge?: string;
  badgeColor?: string;
}

export const FoodCard: React.FC<FoodCardProps> = ({ food, badge, badgeColor = 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' }) => {
  const [showRecipeModal, setShowRecipeModal] = useState(false);

  return (
    <>
      <div className="glass-card rounded-2xl overflow-hidden border border-slate-800 hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between group">
        <div>
          {/* Image & Badges Overlay */}
          <div className="relative h-44 w-full overflow-hidden bg-slate-900">
            <img
              src={food.image_url}
              alt={food.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
            
            {/* Top Badges */}
            <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
              {badge && (
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border backdrop-blur-md shadow-sm ${badgeColor}`}>
                  {badge}
                </span>
              )}
              {food.vegetarian && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/80 text-slate-950 shadow">
                  Veg
                </span>
              )}
              {food.vegan && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-teal-400 text-slate-950 shadow">
                  Vegan
                </span>
              )}
            </div>

            {/* Price & Rating Bottom Right */}
            <div className="absolute bottom-3 right-3 flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-slate-900/80 backdrop-blur-md text-[11px] font-bold text-slate-300 border border-slate-700">
                {food.price_range}
              </span>
              <span className="px-2 py-0.5 rounded-md bg-amber-500/20 backdrop-blur-md text-[11px] font-bold text-amber-300 border border-amber-500/30 flex items-center gap-1">
                <Star className="w-3 h-3 text-amber-400 fill-current" />
                {food.rating}
              </span>
            </div>
          </div>

          {/* Body Content */}
          <div className="p-4 space-y-3">
            <div>
              <div className="flex items-center justify-between text-[11px] text-emerald-400 font-semibold uppercase tracking-wider mb-1">
                <span>{food.cuisine} • {food.category}</span>
                <span className="flex items-center gap-1 text-slate-400 font-normal">
                  <Clock className="w-3 h-3" /> {food.preparation_time} min
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-100 group-hover:text-emerald-300 transition-colors line-clamp-1">
                {food.name}
              </h3>
              <p className="text-xs text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                {food.description}
              </p>
            </div>

            {/* Macros Grid */}
            <div className="grid grid-cols-4 gap-1 p-2 rounded-xl bg-slate-900/80 border border-slate-800 text-center text-[10px]">
              <div>
                <span className="text-slate-500 block">Cal</span>
                <span className="font-bold text-slate-200">{food.calories}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Prot</span>
                <span className="font-bold text-emerald-400">{food.protein}g</span>
              </div>
              <div>
                <span className="text-slate-500 block">Carbs</span>
                <span className="font-bold text-amber-400">{food.carbs}g</span>
              </div>
              <div>
                <span className="text-slate-500 block">Fat</span>
                <span className="font-bold text-indigo-400">{food.fat}g</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1">
              {food.mood_tags.slice(0, 3).map((tag, idx) => (
                <span key={idx} className="px-2 py-0.5 rounded text-[10px] bg-slate-800/80 text-slate-300 border border-slate-700/60">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="p-4 pt-0">
          <button
            onClick={() => setShowRecipeModal(true)}
            className="w-full py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 hover:text-white border border-slate-700 flex items-center justify-center gap-1.5 transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
            <span>View Recipe & Details</span>
          </button>
        </div>
      </div>

      {/* Recipe Modal */}
      {showRecipeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="glass-panel w-full max-w-2xl rounded-2xl border border-slate-700 p-6 space-y-5 max-h-[90vh] overflow-y-auto relative shadow-2xl">
            <button
              onClick={() => setShowRecipeModal(false)}
              className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4">
              <img src={food.image_url} alt={food.name} className="w-20 h-20 rounded-xl object-cover border border-slate-700" />
              <div>
                <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">{food.cuisine} • {food.category}</span>
                <h2 className="text-xl font-bold text-slate-100">{food.name}</h2>
                <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
                  <span>⏱ {food.preparation_time} mins</span>
                  <span>🔥 {food.calories} kcal</span>
                  <span>🌶️ Spice: {food.spice_level}</span>
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed bg-slate-900/60 p-3 rounded-xl border border-slate-800">
              {food.description}
            </p>

            {/* Ingredients */}
            <div>
              <h4 className="text-sm font-bold text-slate-200 mb-2">Ingredients</h4>
              <div className="flex flex-wrap gap-1.5">
                {food.ingredients.map((ing, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-lg text-xs bg-slate-900 border border-slate-800 text-slate-300">
                    • {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Steps */}
            <div>
              <h4 className="text-sm font-bold text-slate-200 mb-2">Preparation Steps</h4>
              <ol className="space-y-2 text-xs text-slate-300">
                {food.recipe_steps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 bg-slate-900/40 p-2.5 rounded-lg border border-slate-800/60">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Nutritional Notes */}
            {food.nutritional_notes && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300/90 leading-relaxed">
                <span className="font-bold text-emerald-400 block mb-1">🌿 Nutritional Science Notes:</span>
                {food.nutritional_notes}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
