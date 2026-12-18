import React, { useState } from 'react';
import { api } from '../services/api';
import { Camera, Upload, Sparkles, CheckCircle2, ShieldAlert, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FoodImageUploader() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const handleClassify = async () => {
    if (!selectedImage && !previewUrl) return;
    setLoading(true);
    try {
      const res = await api.classifyFoodImage(selectedImage ? selectedImage.name : 'uploaded_food.jpg');
      setResult(res.data);
    } catch (err) {
      console.error('Classification error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel p-8 rounded-3xl space-y-6 max-w-2xl mx-auto">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400 mx-auto flex items-center justify-center">
          <Camera className="w-6 h-6" />
        </div>
        <h3 className="font-black text-xl text-zinc-900 dark:text-zinc-100">AI Food Image Recognition</h3>
        <p className="text-xs text-zinc-500">Upload a food photo to identify the dish, visible ingredients, and estimated macros.</p>
      </div>

      {/* Upload Dropzone */}
      <div className="border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-2xl p-6 text-center space-y-3 bg-zinc-50/50 dark:bg-zinc-800/50 relative">
        {previewUrl ? (
          <div className="relative h-48 w-full rounded-xl overflow-hidden">
            <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
            <button
              onClick={() => { setPreviewUrl(''); setSelectedImage(null); setResult(null); }}
              className="absolute top-2 right-2 bg-black/60 text-white p-1.5 rounded-full text-xs"
            >
              ✕
            </button>
          </div>
        ) : (
          <label className="cursor-pointer block space-y-2">
            <Upload className="w-8 h-8 text-zinc-400 mx-auto" />
            <span className="text-xs font-bold text-brand-600 dark:text-brand-400 block">Click to upload food photo</span>
            <span className="text-[10px] text-zinc-400 block">PNG, JPG up to 5MB</span>
            <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
          </label>
        )}
      </div>

      <button
        onClick={handleClassify}
        disabled={loading || (!selectedImage && !previewUrl)}
        className="w-full py-3.5 rounded-2xl bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white font-bold text-xs shadow-lg shadow-brand-500/25 flex items-center justify-center space-x-2"
      >
        <Sparkles className="w-4 h-4 text-amber-200" />
        <span>{loading ? 'Analyzing Food Image...' : 'Identify Food & Extract Ingredients'}</span>
      </button>

      {/* AI Vision Results */}
      {result && (
        <div className="p-6 rounded-2xl bg-brand-50/60 dark:bg-zinc-800/80 border border-brand-200/50 space-y-4 animate-fade-in">
          <div className="flex items-center justify-between border-b border-brand-200 dark:border-zinc-700 pb-3">
            <div>
              <span className="text-[10px] uppercase font-bold text-brand-500">Predicted Dish</span>
              <h4 className="text-xl font-black text-zinc-900 dark:text-zinc-100">{result.prediction}</h4>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-bold">
              {result.confidence_score}% Confidence
            </span>
          </div>

          {/* Visible Ingredients */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">Visible Ingredients</h5>
            <div className="flex flex-wrap gap-1.5">
              {result.visible_ingredients?.map((ing, idx) => (
                <span key={idx} className="px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-700 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                  ✓ {ing}
                </span>
              ))}
            </div>
          </div>

          {/* Estimated Nutrition */}
          <div className="grid grid-cols-4 gap-2 text-center pt-2">
            <div className="p-2 rounded-xl bg-white dark:bg-zinc-700 text-xs">
              <span className="block font-bold">{result.estimated_nutrition.calories}</span>
              <span className="text-[10px] text-zinc-400">kcal</span>
            </div>
            <div className="p-2 rounded-xl bg-white dark:bg-zinc-700 text-xs">
              <span className="block font-bold">{result.estimated_nutrition.protein}g</span>
              <span className="text-[10px] text-zinc-400">Protein</span>
            </div>
            <div className="p-2 rounded-xl bg-white dark:bg-zinc-700 text-xs">
              <span className="block font-bold">{result.estimated_nutrition.carbohydrates}g</span>
              <span className="text-[10px] text-zinc-400">Carbs</span>
            </div>
            <div className="p-2 rounded-xl bg-white dark:bg-zinc-700 text-xs">
              <span className="block font-bold">{result.estimated_nutrition.fats}g</span>
              <span className="text-[10px] text-zinc-400">Fats</span>
            </div>
          </div>

          {result.food_id && (
            <Link
              to={`/foods/${result.food_id}`}
              className="w-full py-2.5 rounded-xl bg-zinc-900 text-white text-xs font-bold text-center block"
            >
              View Complete Recipe & Instructions
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
