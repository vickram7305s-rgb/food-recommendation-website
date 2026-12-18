import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Flame, Star, Bookmark, Leaf, Flame as FlameIcon } from 'lucide-react';
import { api } from '../services/api';

export default function FoodCard({ food, isSavedInitial = false, onToggleSave }) {
  const [saved, setSaved] = React.useState(isSavedInitial);
  const [saving, setSaving] = React.useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setSaving(true);
    try {
      const res = await api.toggleSaveFood(food.id);
      setSaved(res.saved);
      if (onToggleSave) onToggleSave(food.id, res.saved);
    } catch (err) {
      console.error('Error saving food:', err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="group glass-card rounded-3xl overflow-hidden flex flex-col h-full relative">
      
      {/* Food Photo Container */}
      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        <img
          src={food.image_url}
          alt={food.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <div className="flex items-center space-x-1.5">
            <span className="px-3 py-1 rounded-full text-xs font-bold text-white bg-black/40 backdrop-blur-md border border-white/20">
              {food.cuisine}
            </span>
            {food.vegetarian && (
              <span className="p-1.5 rounded-full text-emerald-400 bg-emerald-950/60 backdrop-blur-md border border-emerald-500/30" title="Vegetarian">
                <Leaf className="w-3.5 h-3.5" />
              </span>
            )}
          </div>

          {/* Bookmark Button */}
          <button
            onClick={handleSave}
            disabled={saving}
            className={`p-2 rounded-full backdrop-blur-md transition-all ${
              saved
                ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/40'
                : 'bg-black/40 text-white hover:bg-white hover:text-zinc-900'
            }`}
            title={saved ? 'Remove from saved' : 'Save food item'}
          >
            <Bookmark className={`w-4 h-4 ${saved ? 'fill-white' : ''}`} />
          </button>
        </div>

        {/* Rating Badge at bottom of image */}
        <div className="absolute bottom-3 left-3 flex items-center space-x-1 px-2.5 py-1 rounded-full bg-amber-500 text-white text-xs font-bold shadow-md">
          <Star className="w-3.5 h-3.5 fill-white text-white" />
          <span>{food.rating ? food.rating.toFixed(1) : '4.8'}</span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider mb-1">
            {food.category} • {food.meal_type}
          </div>
          <Link to={`/foods/${food.id}`} className="group-hover:text-brand-500 transition-colors">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 line-clamp-1">
              {food.name}
            </h3>
          </Link>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 mt-1.5 leading-relaxed">
            {food.description}
          </p>
        </div>

        {/* Meta Stats */}
        <div className="pt-3 border-t border-zinc-200/60 dark:border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
          <div className="flex items-center space-x-1">
            <Clock className="w-3.5 h-3.5 text-zinc-400" />
            <span>{food.preparation_time} mins</span>
          </div>
          <div className="flex items-center space-x-1">
            <Flame className="w-3.5 h-3.5 text-orange-500" />
            <span>{food.calories} kcal</span>
          </div>
          <span className="font-semibold text-zinc-700 dark:text-zinc-300">{food.price_range || '$$'}</span>
        </div>

        {/* Action Button */}
        <Link
          to={`/foods/${food.id}`}
          className="w-full mt-2 py-2.5 rounded-xl text-center text-xs font-bold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950/30 hover:bg-brand-500 hover:text-white transition-all block"
        >
          View Full Details & Recipe
        </Link>
      </div>

    </div>
  );
}
