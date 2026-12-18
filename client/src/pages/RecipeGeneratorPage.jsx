import React, { useState } from 'react';
import { ChefHat, Sparkles, Clock, Flame, Utensils, CheckCircle2, Bookmark, Share2, Timer, BookOpen, Heart, RefreshCw } from 'lucide-react';

export default function RecipeGeneratorPage() {
  const [ingredients, setIngredients] = useState(['Chicken Breast', 'Garlic', 'Olive Oil', 'Pasta', 'Heavy Cream', 'Parmesan']);
  const [ingredientInput, setIngredientInput] = useState('');
  const [dietary, setDietary] = useState('High Protein');
  const [maxTime, setMaxTime] = useState(30);
  const [skillLevel, setSkillLevel] = useState('Intermediate');
  const [moodTone, setMoodTone] = useState('Cozy Comfort');
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const [generatedRecipe, setGeneratedRecipe] = useState({
    title: 'Creamy Garlic Parmesan Chicken Fettuccine',
    subtitle: 'A rich, restaurant-quality comfort dish cooked under 25 minutes using your pantry staples.',
    prepTime: '10 mins',
    cookTime: '15 mins',
    servings: 2,
    calories: 580,
    difficulty: 'Intermediate',
    nutrition: {
      protein: '42g',
      carbs: '48g',
      fats: '22g',
      fiber: '4g'
    },
    ingredientsList: [
      '300g Chicken Breast (sliced into strips)',
      '200g Fettuccine or any pasta',
      '4 cloves Garlic (minced)',
      '1/2 cup Heavy Cream (or Greek yoghurt sub)',
      '1/3 cup Freshly Grated Parmesan',
      '2 tbsp Olive Oil',
      '1 tsp Italian Seasoning & Black Pepper',
      'Fresh Parsley for garnish'
    ],
    steps: [
      { step: 1, title: 'Boil Pasta', text: 'Bring a large pot of salted water to boil. Cook fettuccine for 9-10 minutes until al dente. Reserve 1/4 cup pasta water and drain.' },
      { step: 2, title: 'Sear Chicken', text: 'Heat 1 tbsp olive oil in a skillet over medium-high heat. Season chicken with salt & Italian herbs. Cook for 5-6 mins until golden brown. Transfer to plate.' },
      { step: 3, title: 'Simmer Garlic Cream Sauce', text: 'In the same skillet, add remaining oil and minced garlic. Sauté for 60 seconds until fragrant. Pour heavy cream and reserved pasta water, simmer on low heat for 3 mins.' },
      { step: 4, title: 'Combine & Serve', text: 'Stir in grated parmesan until smooth and creamy. Toss cooked pasta and chicken back into the sauce. Garnish with cracked black pepper and fresh parsley.' }
    ],
    chefTips: 'For extra depth, toss a pinch of red chili flakes into the garlic oil during sautéing!',
    beveragePairing: 'Crisp Pinot Grigio or Iced Lemon Basil Mint Water.'
  });

  const handleAddIngredient = (e) => {
    e.preventDefault();
    if (ingredientInput.trim() && !ingredients.includes(ingredientInput.trim())) {
      setIngredients([...ingredients, ingredientInput.trim()]);
      setIngredientInput('');
    }
  };

  const handleRemoveIngredient = (item) => {
    setIngredients(ingredients.filter(i => i !== item));
  };

  const handleGenerate = () => {
    setLoading(true);
    setSaved(false);
    setTimeout(() => {
      const isVeg = dietary === 'Vegetarian' || dietary === 'Vegan';
      const mainIng = ingredients.find(i => !isVeg && (i.toLowerCase().includes('chicken') || i.toLowerCase().includes('paneer') || i.toLowerCase().includes('mushroom'))) || (isVeg ? 'Mushroom' : 'Paneer');

      setGeneratedRecipe({
        title: isVeg ? `Gourmet Creamy ${mainIng} & Garlic Risotto` : `Sizzling Garlic Butter ${mainIng} Skillet`,
        subtitle: `Specially crafted by Milo AI for your ${moodTone.toLowerCase()} mood and ${dietary} goals.`,
        prepTime: `${Math.min(15, Math.floor(maxTime / 2))} mins`,
        cookTime: `${Math.max(10, maxTime - 10)} mins`,
        servings: 2,
        calories: isVeg ? 430 : 540,
        difficulty: skillLevel,
        nutrition: {
          protein: isVeg ? '24g' : '38g',
          carbs: '42g',
          fats: '18g',
          fiber: '6g'
        },
        ingredientsList: ingredients.map((ing, idx) => `${idx === 0 ? '300g' : '1 portion'} ${ing}`),
        steps: [
          { step: 1, title: 'Prep & Aromatics', text: `Prep ${ingredients.slice(0, 3).join(', ')}. Heat pan with olive oil or butter.` },
          { step: 2, title: 'Cook Key Ingredients', text: `Sauté main ingredients over medium heat until fragrant and cooked to golden perfection.` },
          { step: 3, title: 'Flavor Sauce Reduction', text: `Simmer with seasoning and herbs according to your ${moodTone} preference.` },
          { step: 4, title: 'Plate & Serve', text: `Serve fresh and warm. Enjoy your custom home-cooked masterpiece!` }
        ],
        chefTips: 'Keep pan heat consistent to lock in flavors without burning garlic.',
        beveragePairing: 'Fresh Sparking Citrus Lemonade.'
      });
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
          <ChefHat className="w-4 h-4" />
          <span>Milo AI Culinary Assistant</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-zinc-100">
          AI Home Cooking Recipe Generator
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
          Turn your available fridge ingredients into restaurant-grade step-by-step custom recipes customized to your mood, skill, and dietary goals.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Generator Controls */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6">
            <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100 flex items-center space-x-2">
              <Utensils className="w-5 h-5 text-brand-500" />
              <span>Recipe Customizer</span>
            </h3>

            {/* Ingredients */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Available Ingredients</label>
              <form onSubmit={handleAddIngredient} className="flex gap-2">
                <input
                  type="text"
                  value={ingredientInput}
                  onChange={(e) => setIngredientInput(e.target.value)}
                  placeholder="Add ingredient e.g. Broccoli"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white dark:bg-zinc-800 text-xs border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:border-brand-500"
                />
                <button type="submit" className="px-4 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold">
                  Add
                </button>
              </form>
              <div className="flex flex-wrap gap-2 pt-1">
                {ingredients.map((item, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-lg bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-semibold flex items-center gap-1.5">
                    <span>{item}</span>
                    <button onClick={() => handleRemoveIngredient(item)} className="hover:text-red-500">×</button>
                  </span>
                ))}
              </div>
            </div>

            {/* Dietary Preference */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Dietary Goal</label>
              <div className="grid grid-cols-3 gap-2">
                {['High Protein', 'Vegetarian', 'Vegan', 'Low Carb', 'Keto', 'Balanced'].map((option) => (
                  <button
                    key={option}
                    onClick={() => setDietary(option)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold transition-all ${
                      dietary === option
                        ? 'bg-brand-500 text-white shadow-md'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {/* Time & Skill */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Max Time: {maxTime} mins</label>
                <input
                  type="range"
                  min="15"
                  max="60"
                  step="5"
                  value={maxTime}
                  onChange={(e) => setMaxTime(Number(e.target.value))}
                  className="w-full accent-brand-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Cooking Skill</label>
                <select
                  value={skillLevel}
                  onChange={(e) => setSkillLevel(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-semibold"
                >
                  <option value="Beginner">Beginner Easy</option>
                  <option value="Intermediate">Intermediate Chef</option>
                  <option value="MasterChef">MasterChef Pro</option>
                </select>
              </div>
            </div>

            {/* Mood Tone */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Mood Vibe</label>
              <div className="grid grid-cols-2 gap-2">
                {['Cozy Comfort', 'Gourmet Bistro', 'Quick & Simple', 'High Energy Fit'].map((vibe) => (
                  <button
                    key={vibe}
                    onClick={() => setMoodTone(vibe)}
                    className={`p-2 rounded-xl text-xs font-semibold text-left transition-all ${
                      moodTone === vibe
                        ? 'bg-amber-500 text-white font-bold'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    ✨ {vibe}
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || ingredients.length === 0}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-brand-500 to-orange-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/25 flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Milo AI Is Crafting Recipe...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-200" />
                  <span>Generate Custom AI Recipe</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Recipe Result Display */}
        <div className="lg:col-span-7 space-y-6">
          {generatedRecipe && (
            <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-8 relative border border-amber-500/20">
              
              {/* Header Badges & Actions */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6">
                <div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-bold uppercase tracking-wider inline-block mb-2">
                    {generatedRecipe.difficulty} • {dietary}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-100">
                    {generatedRecipe.title}
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                    {generatedRecipe.subtitle}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setSaved(!saved)}
                    className={`p-3 rounded-2xl border transition-all ${
                      saved
                        ? 'bg-red-500 text-white border-red-500'
                        : 'border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                    }`}
                    title="Bookmark Recipe"
                  >
                    <Heart className={`w-5 h-5 ${saved ? 'fill-white' : ''}`} />
                  </button>
                  <button
                    onClick={() => alert('Recipe link copied to clipboard!')}
                    className="p-3 rounded-2xl border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    title="Share Recipe"
                  >
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Quick Info Bar */}
              <div className="grid grid-cols-4 gap-3 bg-zinc-50 dark:bg-zinc-800/60 p-4 rounded-2xl text-center">
                <div>
                  <Clock className="w-4 h-4 text-brand-500 mx-auto mb-1" />
                  <p className="text-[10px] text-zinc-400 uppercase font-bold">Prep Time</p>
                  <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{generatedRecipe.prepTime}</p>
                </div>
                <div>
                  <Timer className="w-4 h-4 text-amber-500 mx-auto mb-1" />
                  <p className="text-[10px] text-zinc-400 uppercase font-bold">Cook Time</p>
                  <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{generatedRecipe.cookTime}</p>
                </div>
                <div>
                  <Utensils className="w-4 h-4 text-emerald-500 mx-auto mb-1" />
                  <p className="text-[10px] text-zinc-400 uppercase font-bold">Servings</p>
                  <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{generatedRecipe.servings} Persons</p>
                </div>
                <div>
                  <Flame className="w-4 h-4 text-orange-500 mx-auto mb-1" />
                  <p className="text-[10px] text-zinc-400 uppercase font-bold">Calories</p>
                  <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{generatedRecipe.calories} kcal</p>
                </div>
              </div>

              {/* Macros Breakdown */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Macronutrient Profile</h4>
                <div className="grid grid-cols-4 gap-2">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 text-center">
                    <span className="text-[10px] block font-bold">PROTEIN</span>
                    <span className="text-xs font-black">{generatedRecipe.nutrition.protein}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 text-center">
                    <span className="text-[10px] block font-bold">CARBS</span>
                    <span className="text-xs font-black">{generatedRecipe.nutrition.carbs}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 text-center">
                    <span className="text-[10px] block font-bold">FATS</span>
                    <span className="text-xs font-black">{generatedRecipe.nutrition.fats}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-center">
                    <span className="text-[10px] block font-bold">FIBER</span>
                    <span className="text-xs font-black">{generatedRecipe.nutrition.fiber}</span>
                  </div>
                </div>
              </div>

              {/* Ingredients List */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center space-x-2">
                  <BookOpen className="w-4 h-4 text-brand-500" />
                  <span>Required Ingredients</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {generatedRecipe.ingredientsList.map((item, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 text-xs text-zinc-800 dark:text-zinc-200 flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cooking Steps */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center space-x-2">
                  <ChefHat className="w-4 h-4 text-amber-500" />
                  <span>Step-by-Step Cooking Instructions</span>
                </h4>
                <div className="space-y-3">
                  {generatedRecipe.steps.map((st) => (
                    <div key={st.step} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border-l-4 border-l-amber-500 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase">Step {st.step}: {st.title}</span>
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed font-medium">
                        {st.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chef Tips */}
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 space-y-1">
                <p className="font-bold flex items-center space-x-1">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>Milo's Pro Chef Tip:</span>
                </p>
                <p className="text-xs">{generatedRecipe.chefTips}</p>
                <p className="text-xs pt-1"><strong>Suggested Beverage Pairing:</strong> {generatedRecipe.beveragePairing}</p>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}
