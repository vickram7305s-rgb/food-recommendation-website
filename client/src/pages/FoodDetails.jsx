import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import NutritionCard from '../components/NutritionCard';
import FoodCard from '../components/FoodCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { Clock, Star, Flame, Bookmark, ArrowLeft, CheckCircle2, ShieldAlert, Utensils, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function FoodDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function loadFoodDetails() {
      setLoading(true);
      try {
        const res = await api.getFoodById(id);
        setData(res.data);
        setSaved(res.data.is_saved);
      } catch (err) {
        console.error('Error loading food:', err);
      } finally {
        setLoading(false);
      }
    }
    loadFoodDetails();
  }, [id]);

  const handleSaveToggle = async () => {
    try {
      const res = await api.toggleSaveFood(id);
      setSaved(res.saved);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <LoadingSkeleton count={3} />
      </div>
    );
  }

  if (!data || !data.food) {
    return (
      <div className="max-w-md mx-auto my-20 text-center space-y-4">
        <h2 className="text-2xl font-bold">Food Not Found</h2>
        <Link to="/foods" className="text-brand-500 font-bold hover:underline">
          Return to Catalog
        </Link>
      </div>
    );
  }

  const { food, similar_foods } = data;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Back Link */}
      <Link to="/recommendations" className="inline-flex items-center space-x-2 text-xs font-bold text-zinc-500 hover:text-brand-500">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Recommendations</span>
      </Link>

      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        
        {/* Large Food Image */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl h-80 sm:h-96 w-full">
          <img
            src={food.image_url}
            alt={food.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          
          <div className="absolute top-4 right-4">
            <button
              onClick={handleSaveToggle}
              className={`p-3 rounded-full backdrop-blur-md transition-all ${
                saved ? 'bg-brand-500 text-white shadow-xl' : 'bg-black/50 text-white hover:bg-white hover:text-zinc-900'
              }`}
            >
              <Bookmark className={`w-5 h-5 ${saved ? 'fill-white' : ''}`} />
            </button>
          </div>

          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="px-3.5 py-1.5 rounded-full bg-brand-500 text-white text-xs font-bold shadow-md">
                {food.cuisine}
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-bold border border-white/20">
                {food.category}
              </span>
            </div>
            <div className="flex items-center space-x-1 px-3 py-1.5 rounded-full bg-amber-500 text-white text-xs font-black shadow-md">
              <Star className="w-4 h-4 fill-white" />
              <span>{food.rating ? food.rating.toFixed(1) : '4.8'}</span>
            </div>
          </div>
        </div>

        {/* Title & Overview */}
        <div className="space-y-6">
          <div>
            <div className="text-xs font-bold text-brand-600 dark:text-brand-400 uppercase tracking-widest mb-1">
              {food.meal_type} Recipe
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-zinc-100">
              {food.name}
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-300 mt-3 leading-relaxed">
              {food.description}
            </p>
          </div>

          {/* Quick Badges */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-zinc-700 dark:text-zinc-300 border-y border-zinc-200 dark:border-zinc-800 py-4">
            <div className="flex items-center space-x-1.5">
              <Clock className="w-4 h-4 text-brand-500" />
              <span>Prep Time: {food.preparation_time} mins</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <Flame className="w-4 h-4 text-orange-500" />
              <span>Calories: {food.calories} kcal</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <Utensils className="w-4 h-4 text-amber-500" />
              <span>Spice: {food.spice_level ? food.spice_level.toUpperCase() : 'MEDIUM'}</span>
            </div>
          </div>

          {/* Allergen Warning */}
          {food.allergens?.length > 0 && (
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 flex items-center space-x-3 text-xs text-amber-800 dark:text-amber-300">
              <ShieldAlert className="w-5 h-5 flex-shrink-0 text-amber-600" />
              <div>
                <span className="font-bold">Allergen Notice: </span>
                <span>Contains {food.allergens.join(', ')}.</span>
              </div>
            </div>
          )}

          {/* Save & Order Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                addToCart({
                  id: food.id,
                  name: food.name,
                  price: food.price_num || 250,
                  image_url: food.image_url,
                  quantity: 1
                });
              }}
              className="flex-1 py-3.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-sm shadow-xl shadow-orange-500/25 transition-all flex items-center justify-center space-x-2"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>Add to Cart (₹{food.price_num || 250})</span>
            </button>

            <button
              onClick={handleSaveToggle}
              className={`px-6 py-3.5 rounded-2xl font-bold text-sm shadow-md transition-all ${
                saved
                  ? 'bg-zinc-800 text-white hover:bg-zinc-900'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200'
              }`}
            >
              {saved ? '✓ Saved' : '+ Save'}
            </button>
          </div>
        </div>

      </div>

      {/* Nutrition Macro Breakdown */}
      <NutritionCard
        calories={food.calories}
        protein={food.protein}
        carbohydrates={food.carbohydrates}
        fats={food.fats}
        notes={food.nutritional_notes}
      />

      {/* Ingredients & Recipe Steps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Ingredients Checklist */}
        <div className="glass-panel p-8 rounded-3xl space-y-4">
          <h3 className="font-bold text-xl text-zinc-900 dark:text-zinc-100">Ingredients</h3>
          <ul className="space-y-3">
            {food.ingredients?.map((ing, idx) => (
              <li key={idx} className="flex items-center space-x-3 text-sm text-zinc-700 dark:text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>{ing}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Recipe Steps */}
        <div className="glass-panel p-8 rounded-3xl space-y-4">
          <h3 className="font-bold text-xl text-zinc-900 dark:text-zinc-100">Step-by-Step Recipe</h3>
          <ol className="space-y-4">
            {food.recipe_steps?.map((step, idx) => (
              <li key={idx} className="flex items-start space-x-3 text-sm text-zinc-700 dark:text-zinc-300">
                <span className="w-6 h-6 rounded-full bg-brand-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>

      </div>

      {/* Similar Foods Recommendation Row */}
      {similar_foods?.length > 0 && (
        <div className="space-y-6 pt-6">
          <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Similar Mood Discoveries</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {similar_foods.map((sim) => (
              <FoodCard key={sim.id} food={sim} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
