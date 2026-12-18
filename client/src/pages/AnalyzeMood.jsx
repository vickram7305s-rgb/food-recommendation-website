import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMood } from '../context/MoodContext';
import { Sparkles, ArrowRight, ArrowLeft, CheckCircle2, Utensils, Compass, DollarSign, MapPin } from 'lucide-react';

const MOOD_CARDS = [
  { id: 'happy', label: 'Happy', emoji: '😊', desc: 'Upbeat & Joyful' },
  { id: 'sad', label: 'Sad', emoji: '😔', desc: 'Needs Warm Comfort' },
  { id: 'relaxed', label: 'Relaxed', emoji: '😌', desc: 'Calm & Easygoing' },
  { id: 'stressed', label: 'Stressed', emoji: '😫', desc: 'Needs Stress Relief' },
  { id: 'romantic', label: 'Romantic', emoji: '❤️', desc: 'Special Date Night' },
  { id: 'energetic', label: 'Energetic', emoji: '⚡', desc: 'Active & Fueled' },
  { id: 'tired', label: 'Tired', emoji: '😴', desc: 'Low Energy' },
  { id: 'excited', label: 'Excited', emoji: '🤩', desc: 'Ready to Explore' },
  { id: 'angry', label: 'Angry', emoji: '🤬', desc: 'Fiery & Intense' },
  { id: 'bored', label: 'Bored', emoji: '🥱', desc: 'Craving Excitement' }
];

const CUISINES = [
  'Indian', 'South Indian', 'North Indian', 'Chinese', 'Italian', 'Mexican', 'Arabian', 'Fast Food', 'Desserts', 'Multi-Cuisine'
];

const DIETARY_TYPES = [
  { id: 'Vegetarian', label: 'Vegetarian 🌿' },
  { id: 'Non-Vegetarian', label: 'Non-Vegetarian 🍗' },
  { id: 'Vegan', label: 'Vegan 🌱' },
  { id: 'No Preference', label: 'No Preference ✨' }
];

const TASTES = [
  'Spicy', 'Mild', 'Sweet', 'Sour', 'Savory', 'Healthy', 'Comfort Food'
];

const BUDGETS = ['Under ₹200', '₹200–₹400', '₹400–₹700', '₹700+'];
const DISTANCES = ['Within 1 km', 'Within 3 km', 'Within 5 km', 'Anywhere'];

export default function AnalyzeMood() {
  const { processMood, analyzing } = useMood();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [selectedMood, setSelectedMood] = useState('stressed');
  const [dietary, setDietary] = useState('Vegetarian');
  const [taste, setTaste] = useState('Comfort Food');
  const [cuisine, setCuisine] = useState('South Indian');
  const [budget, setBudget] = useState('₹200–₹400');
  const [distance, setDistance] = useState('Within 3 km');

  const handleSubmit = async () => {
    const promptText = `Mood: ${selectedMood}, Cuisine: ${cuisine}, Budget: ${budget}, Preference: ${dietary}, Taste: ${taste}, Distance: ${distance}`;
    try {
      await processMood(promptText);
      navigate('/recommendations');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn">
      
      {/* Progress Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 text-xs font-black uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>Step {step} of 4 — Mood2Food Wizard</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-white tracking-tight">
          {step === 1 && "How are you feeling today?"}
          {step === 2 && "What kind of food are you craving?"}
          {step === 3 && "Choose your preferred cuisine"}
          {step === 4 && "What's your budget & distance?"}
        </h1>
        <p className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto">
          We turn your emotional state into personalized culinary dishes and reserve available tables!
        </p>
      </div>

      {/* Wizard Step Progress Bar */}
      <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-2 rounded-full overflow-hidden">
        <div
          className="bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 h-full transition-all duration-500"
          style={{ width: `${(step / 4) * 100}%` }}
        />
      </div>

      {/* Card Content */}
      <div className="glass-card p-6 md:p-10 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl space-y-8">
        
        {/* STEP 1: Mood Cards */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 md:gap-4">
              {MOOD_CARDS.map((m) => {
                const isSelected = selectedMood === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => setSelectedMood(m.id)}
                    className={`p-4 rounded-2xl border-2 transition-all text-center flex flex-col items-center justify-center space-y-2 ${
                      isSelected
                        ? 'bg-gradient-to-br from-orange-500 to-amber-500 text-white border-orange-600 shadow-xl shadow-orange-500/25 scale-105'
                        : 'bg-zinc-50 dark:bg-zinc-800/80 text-zinc-800 dark:text-zinc-200 border-zinc-200 dark:border-zinc-700 hover:border-orange-500'
                    }`}
                  >
                    <span className="text-3xl">{m.emoji}</span>
                    <span className="text-sm font-black tracking-tight">{m.label}</span>
                    <span className="text-[10px] opacity-80 font-medium">{m.desc}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={() => setStep(2)}
                className="px-8 py-3.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-sm shadow-xl shadow-orange-500/30 flex items-center space-x-2"
              >
                <span>Next: Craving & Taste</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Dietary & Taste */}
        {step === 2 && (
          <div className="space-y-8">
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-zinc-500 mb-3">
                Dietary Preference
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {DIETARY_TYPES.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setDietary(d.id)}
                    className={`p-4 rounded-2xl border-2 font-bold text-sm transition-all text-center ${
                      dietary === d.id
                        ? 'bg-orange-500 text-white border-orange-600 shadow-lg shadow-orange-500/20'
                        : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-orange-500'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-zinc-500 mb-3">
                Taste & Texture Profile
              </label>
              <div className="flex flex-wrap gap-2.5">
                {TASTES.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTaste(t)}
                    className={`px-5 py-2.5 rounded-full font-bold text-xs transition-all ${
                      taste === t
                        ? 'bg-amber-500 text-zinc-950 font-black shadow-md'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-orange-100'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-between pt-4 border-t border-zinc-200 dark:border-zinc-800">
              <button
                onClick={() => setStep(1)}
                className="px-6 py-3 rounded-2xl bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold text-sm"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="px-8 py-3.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-sm shadow-xl shadow-orange-500/30 flex items-center space-x-2"
              >
                <span>Next: Choose Cuisine</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Cuisine */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {CUISINES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCuisine(c)}
                  className={`p-4 rounded-2xl border-2 font-black text-sm transition-all text-center ${
                    cuisine === c
                      ? 'bg-orange-500 text-white border-orange-600 shadow-xl shadow-orange-500/25 scale-105'
                      : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border-zinc-200 dark:border-zinc-700 hover:border-orange-500'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="flex justify-between pt-4 border-t border-zinc-200 dark:border-zinc-800">
              <button
                onClick={() => setStep(2)}
                className="px-6 py-3 rounded-2xl bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold text-sm"
              >
                Back
              </button>
              <button
                onClick={() => setStep(4)}
                className="px-8 py-3.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-sm shadow-xl shadow-orange-500/30 flex items-center space-x-2"
              >
                <span>Next: Budget & Distance</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Budget & Distance */}
        {step === 4 && (
          <div className="space-y-8">
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-zinc-500 mb-3">
                Preferred Price Range
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {BUDGETS.map((b) => (
                  <button
                    key={b}
                    onClick={() => setBudget(b)}
                    className={`p-4 rounded-2xl border-2 font-black text-sm transition-all text-center ${
                      budget === b
                        ? 'bg-orange-500 text-white border-orange-600 shadow-lg shadow-orange-500/20'
                        : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-orange-500'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-zinc-500 mb-3">
                Maximum Distance
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {DISTANCES.map((d) => (
                  <button
                    key={d}
                    onClick={() => setDistance(d)}
                    className={`p-4 rounded-2xl border-2 font-black text-sm transition-all text-center ${
                      distance === d
                        ? 'bg-amber-500 text-zinc-950 border-amber-600 shadow-lg'
                        : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-orange-500'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Final Summary Box */}
            <div className="p-5 rounded-2xl bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 text-xs font-bold space-y-1">
              <span className="text-orange-600 dark:text-orange-400 font-black uppercase">Your Discovery Input:</span>
              <p className="text-sm font-black text-zinc-900 dark:text-white">
                Mood: <span className="capitalize">{selectedMood}</span> • {dietary} ({taste}) • {cuisine} Cuisine • {budget} • {distance}
              </p>
            </div>

            <div className="flex justify-between pt-4 border-t border-zinc-200 dark:border-zinc-800">
              <button
                onClick={() => setStep(3)}
                className="px-6 py-3 rounded-2xl bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold text-sm"
              >
                Back
              </button>

              <button
                disabled={analyzing}
                onClick={handleSubmit}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 text-white font-black text-base shadow-2xl shadow-orange-500/30 hover:scale-105 transition-all flex items-center space-x-2"
              >
                {analyzing ? (
                  <span>Analyzing Emotion...</span>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>Find My Food & Tables</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}

