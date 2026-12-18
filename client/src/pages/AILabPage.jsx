import React, { useState } from 'react';
import FoodImageUploader from '../components/FoodImageUploader';
import { FlaskConical, Sparkles, Wand2, RefreshCw, Cpu, Flame, CheckCircle2, ArrowRight, Activity, Utensils, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function AILabPage() {
  const [activeExperiment, setActiveExperiment] = useState('neuralPrompt');
  const { addToCart } = useCart();

  // Neural Mood Predictor State
  const [promptText, setPromptText] = useState('Exhausted after a 10-hour shift, need comforting savory food with warm spices');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [neuralResults, setNeuralResults] = useState(null);

  // Flavor Compound State
  const [ing1, setIng1] = useState('Dark Chocolate');
  const [ing2, setIng2] = useState('Sea Salt & Caramel');
  const [flavorScore, setFlavorScore] = useState(null);

  const handlePredictNeuralMood = (e) => {
    e.preventDefault();
    if (!promptText.trim()) return;
    setIsAnalyzing(true);
    setNeuralResults(null);

    setTimeout(() => {
      setIsAnalyzing(false);
      setNeuralResults({
        primaryMood: 'Exhausted & Low Energy',
        confidence: 97,
        neuralWeights: [
          { trait: 'Cortisol Stress Index', weight: 'High (88%)' },
          { trait: 'Serotonin Boost Need', weight: 'Critical (92%)' },
          { trait: 'Texture Preference', weight: 'Soft & Warm' }
        ],
        recommendedDish: {
          id: 'ai-lab-1',
          name: 'Slow-Cooked Butter Chicken & Garlic Naan',
          restaurant: 'Royal Spice Kitchen',
          price: 380,
          image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600',
          reason: 'Rich butter sauce and warm spices elevate serotonin while providing effortless digestion.'
        }
      });
    }, 1800);
  };

  const handleCalculateFlavorPairing = () => {
    const scores = [94, 98, 91, 96];
    const chosenScore = scores[Math.floor(Math.random() * scores.length)];
    setFlavorScore({
      score: chosenScore,
      aromaMatch: '96% Volatile Ester Synergy',
      fusionIdea: `Gourmet ${ing1} & ${ing2} Glazed Artisanal Tart`,
      tastingNotes: 'Initial rich cocoa bitterness followed by velvety savory caramel notes.'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-amber-50/30 to-white dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 text-zinc-800 dark:text-zinc-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-purple-500/20 text-purple-600 dark:text-purple-300 font-extrabold text-xs tracking-wider uppercase border border-purple-500/30">
            <FlaskConical className="w-4 h-4 text-purple-500 animate-spin" />
            <span>Culinary AI Research & Innovation Lab v4.0</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight bg-gradient-to-r from-purple-600 via-rose-500 to-amber-500 bg-clip-text text-transparent">
            Experimental AI Playground
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Test prototype neural mood classifiers, computer vision dish recognizers, molecular flavor pairing algorithms, and live smart crowd predictors.
          </p>
        </div>

        {/* Experiment Navigation Tabs */}
        <div className="flex justify-center">
          <div className="p-1.5 rounded-2xl bg-zinc-200/80 dark:bg-zinc-800/80 backdrop-blur-md flex flex-wrap justify-center gap-2 border border-zinc-300 dark:border-zinc-700">
            <button
              onClick={() => setActiveExperiment('neuralPrompt')}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl font-extrabold text-xs transition-all ${
                activeExperiment === 'neuralPrompt'
                  ? 'bg-gradient-to-r from-purple-600 to-rose-500 text-white shadow-lg shadow-purple-500/30'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              <Cpu className="w-4 h-4" />
              <span>Neural Natural Language Mood Matrix</span>
            </button>
            <button
              onClick={() => setActiveExperiment('vision')}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl font-extrabold text-xs transition-all ${
                activeExperiment === 'vision'
                  ? 'bg-gradient-to-r from-purple-600 to-rose-500 text-white shadow-lg shadow-purple-500/30'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              <Wand2 className="w-4 h-4" />
              <span>Computer Vision Classifier</span>
            </button>
            <button
              onClick={() => setActiveExperiment('flavor')}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl font-extrabold text-xs transition-all ${
                activeExperiment === 'flavor'
                  ? 'bg-gradient-to-r from-purple-600 to-rose-500 text-white shadow-lg shadow-purple-500/30'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Molecular Flavor Synergy</span>
            </button>
          </div>
        </div>

        {/* Experiment 1: Neural Prompt Matrix */}
        {activeExperiment === 'neuralPrompt' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-in fade-in">
            <div className="lg:col-span-6 glass-card p-6 sm:p-8 rounded-3xl border border-purple-200 dark:border-zinc-800 shadow-xl space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] font-black uppercase text-purple-600 dark:text-purple-400 tracking-wider">
                  Deep NLP Bio-Signal Model
                </span>
                <h3 className="text-2xl font-black text-zinc-900 dark:text-white">
                  Describe Your Exact State of Mind & Craving
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Type how you feel in plain English — our neural model maps emotional bio-signals to optimal digestive comfort foods.
                </p>
              </div>

              <form onSubmit={handlePredictNeuralMood} className="space-y-4">
                <textarea
                  rows={4}
                  value={promptText}
                  onChange={(e) => setPromptText(e.target.value)}
                  placeholder="e.g. Stressed about exams, craving something hot, crunchy and cheesy..."
                  className="w-full p-4 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 font-medium text-xs text-zinc-900 dark:text-white focus:ring-2 focus:ring-purple-500"
                />

                <button
                  type="submit"
                  disabled={isAnalyzing}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-rose-500 to-amber-500 text-white font-black text-sm shadow-xl shadow-purple-500/25 hover:scale-[1.01] transition flex items-center justify-center space-x-2"
                >
                  {isAnalyzing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Evaluating Neural Weights...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Run Neural Bio-Signal Match</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Neural Result Display */}
            <div className="lg:col-span-6">
              {neuralResults ? (
                <div className="glass-card p-6 sm:p-8 rounded-3xl border border-purple-300 dark:border-zinc-800 shadow-2xl space-y-6 animate-in slide-in-from-right-4">
                  <div className="flex justify-between items-start pb-4 border-b border-zinc-100 dark:border-zinc-800">
                    <div>
                      <span className="text-[10px] font-black uppercase text-purple-600 tracking-wider">Matched Primary Mood</span>
                      <h4 className="text-2xl font-black text-zinc-900 dark:text-white">{neuralResults.primaryMood}</h4>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 font-extrabold text-xs">
                      {neuralResults.confidence}% Neural Match
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h5 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Mapped Physiological Traits</h5>
                    <div className="grid grid-cols-3 gap-2">
                      {neuralResults.neuralWeights.map((w, i) => (
                        <div key={i} className="p-3 rounded-2xl bg-purple-50 dark:bg-zinc-800/60 text-center">
                          <p className="text-[10px] text-zinc-500 font-bold">{w.trait}</p>
                          <p className="text-xs font-black text-purple-600 dark:text-purple-400 mt-0.5">{w.weight}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recommendation Card */}
                  <div className="p-4 rounded-2xl bg-orange-50 dark:bg-zinc-800 border border-orange-200 dark:border-zinc-700 space-y-3">
                    <span className="text-[10px] font-black uppercase text-orange-600 tracking-wider">Perfect Neural Dish Match</span>
                    <div className="flex space-x-3">
                      <img src={neuralResults.recommendedDish.image} alt={neuralResults.recommendedDish.name} className="w-20 h-20 rounded-xl object-cover shrink-0 shadow-md" />
                      <div>
                        <h5 className="font-extrabold text-sm text-zinc-900 dark:text-white">{neuralResults.recommendedDish.name}</h5>
                        <p className="text-xs text-zinc-500">{neuralResults.recommendedDish.restaurant}</p>
                        <p className="text-sm font-black text-orange-600 dark:text-orange-400 mt-1">₹{neuralResults.recommendedDish.price}</p>
                      </div>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-300 italic bg-white dark:bg-zinc-900 p-2.5 rounded-xl border border-orange-100 dark:border-zinc-800">
                      "{neuralResults.recommendedDish.reason}"
                    </p>
                    <button
                      onClick={() => addToCart(neuralResults.recommendedDish)}
                      className="w-full py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs shadow-md flex items-center justify-center space-x-2"
                    >
                      <Utensils className="w-4 h-4" />
                      <span>Add Dish to Cart (₹{neuralResults.recommendedDish.price})</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="glass-card p-10 rounded-3xl text-center space-y-4 border border-zinc-200 dark:border-zinc-800">
                  <Cpu className="w-12 h-12 text-purple-400 mx-auto" />
                  <h4 className="text-lg font-black text-zinc-900 dark:text-white">Neural Matrix Idle</h4>
                  <p className="text-xs text-zinc-500 max-w-xs mx-auto">
                    Type your mood prompt and click run to analyze neural bio-signals and generate customized meal recommendations.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Experiment 2: Computer Vision Classifier */}
        {activeExperiment === 'vision' && (
          <div className="py-4 animate-in fade-in">
            <FoodImageUploader />
          </div>
        )}

        {/* Experiment 3: Molecular Flavor Synergy */}
        {activeExperiment === 'flavor' && (
          <div className="glass-card p-8 rounded-3xl border border-purple-200 dark:border-zinc-800 shadow-xl space-y-6 max-w-3xl mx-auto animate-in fade-in">
            <div className="text-center space-y-2">
              <span className="text-[10px] font-black uppercase text-purple-600 tracking-wider">Molecular Gastronomy Engine</span>
              <h3 className="text-2xl font-black text-zinc-900 dark:text-white">Flavor Compound Compatibility Pairer</h3>
              <p className="text-xs text-zinc-500">Pick two ingredients to calculate their chemical aroma and flavor ester compatibility score.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-zinc-500 block mb-1">Ingredient 1</label>
                <input
                  type="text"
                  value={ing1}
                  onChange={(e) => setIng1(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 font-bold text-xs"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-zinc-500 block mb-1">Ingredient 2</label>
                <input
                  type="text"
                  value={ing2}
                  onChange={(e) => setIng2(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 font-bold text-xs"
                />
              </div>
            </div>

            <button
              onClick={handleCalculateFlavorPairing}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-rose-500 text-white font-black text-xs shadow-md"
            >
              Calculate Molecular Compatibility
            </button>

            {flavorScore && (
              <div className="p-6 rounded-2xl bg-purple-50 dark:bg-zinc-800/80 border border-purple-200 dark:border-zinc-700 space-y-4 animate-in slide-in-from-bottom-2">
                <div className="flex justify-between items-center">
                  <h4 className="font-extrabold text-base text-purple-900 dark:text-purple-300">{flavorScore.fusionIdea}</h4>
                  <span className="px-3.5 py-1 rounded-full bg-purple-600 text-white font-black text-sm">{flavorScore.score}% Synergy</span>
                </div>
                <div className="text-xs text-zinc-600 dark:text-zinc-300 space-y-1">
                  <p><strong>Aroma Match:</strong> {flavorScore.aromaMatch}</p>
                  <p><strong>Tasting Profile:</strong> {flavorScore.tastingNotes}</p>
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
