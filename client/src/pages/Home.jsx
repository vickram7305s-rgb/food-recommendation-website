import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import MoodInput from '../components/MoodInput';
import MoodSelector from '../components/MoodSelector';
import { useMood } from '../context/MoodContext';
import { useCart } from '../context/CartContext';
import { Sparkles, Utensils, Heart, ShieldCheck, ArrowRight, Activity, Smile, Coffee, Soup, MapPin, Search, Star, Clock, Flame, Tag, Plus, HelpCircle, Wallet, MessageSquare, AlertCircle, X, CheckCircle2 } from 'lucide-react';
import SpinFoodWheel from '../components/SpinFoodWheel';

const MOODS = [
  { id: 'happy', label: '😊 Happy', desc: 'Upbeat & Joyful' },
  { id: 'sad', label: '😢 Sad', desc: 'Comfort & Warmth' },
  { id: 'tired', label: '😴 Tired', desc: 'Energy Boosters' },
  { id: 'stressed', label: '😡 Stressed', desc: 'Relaxing Comfort' },
  { id: 'romantic', label: '❤️ Romantic', desc: 'Candlelight & Fine' },
  { id: 'excited', label: '🔥 Excited', desc: 'Fiery & Bold' },
  { id: 'relaxed', label: '🧘 Relaxed', desc: 'Light & Fresh' },
  { id: 'adventurous', label: '🤩 Adventurous', desc: 'Exotic & Fusion' },
  { id: 'unwell', label: '🤒 Unwell', desc: 'Healing Soups' }
];

const CONTEXTS = [
  'Eating alone', 'Family dinner', 'Friends hang', 'Romantic Date', 'Party', 'Late-night crave', 'Office lunch', 'College break', 'Travel snack'
];

const BUDGETS = [
  { label: 'Under ₹150 (Student)', value: 150 },
  { label: '₹100–₹200', value: 200 },
  { label: '₹200–₹400', value: 400 },
  { label: '₹400–₹700', value: 700 },
  { label: '₹700+', value: 1200 }
];

const CUISINES = [
  'South Indian', 'North Indian', 'Chinese', 'Italian', 'Mexican', 'Fast Food', 'Biryani', 'Desserts', 'Bakery', 'Healthy', 'Vegan'
];

const OCCASIONS = [
  { id: 'date_night', label: '🕯️ Romantic Date Night' },
  { id: 'student', label: '🎓 Student Food (Under ₹150)' },
  { id: 'family', label: '👨‍👩‍👧‍👦 Family Dinner' },
  { id: 'solo', label: '🧘 Solo Meal' },
  { id: 'late_night', label: '🌙 Late Night' },
  { id: 'celebration', label: '🎉 Celebration' }
];

export default function Home() {
  const [selectedOccasion, setSelectedOccasion] = useState('date_night');
  const [selectedMood, setSelectedMood] = useState('happy');
  const [selectedContext, setSelectedContext] = useState('Eating alone');
  const [selectedBudget, setSelectedBudget] = useState('₹200–₹400');
  const [selectedCuisine, setSelectedCuisine] = useState('South Indian');
  const [restaurants, setRestaurants] = useState([]);
  const [featuredFoods, setFeaturedFoods] = useState([]);

  // New features state
  const [budgetData, setBudgetData] = useState(null);
  const [oneTapLoading, setOneTapLoading] = useState(false);
  const [oneTapResults, setOneTapResults] = useState(null);
  const [showOneTapModal, setShowOneTapModal] = useState(false);

  // Conversational Discovery state
  const [showDiscoveryModal, setShowDiscoveryModal] = useState(false);
  const [userDiscoveryText, setUserDiscoveryText] = useState('');
  const [discoveryHistory, setDiscoveryHistory] = useState([]);
  const [discoveryState, setDiscoveryState] = useState(null);
  const [discoveryLoading, setDiscoveryLoading] = useState(false);

  const { processMood, analyzing } = useMood();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/api/restaurants')
      .then(r => r.json())
      .then(data => {
        if (data.success && data.restaurants) {
          setRestaurants(data.restaurants.slice(0, 6));
        }
      })
      .catch(() => {});

    fetch('/api/foods')
      .then(r => r.json())
      .then(data => {
        if (data.success && data.foods) {
          setFeaturedFoods(data.foods.slice(0, 6));
        }
      })
      .catch(() => {});

    // Fetch Budget Data
    const token = localStorage.getItem('token');
    if (token) {
      fetch('/api/budget', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(r => r.json())
        .then(d => {
          if (d.success) setBudgetData(d.data);
        })
        .catch(() => {});
    }
  }, []);

  const handleMoodSubmit = async (inputText) => {
    try {
      await processMood(inputText || `${selectedMood} mood, ${selectedContext}, budget ${selectedBudget}, preference ${selectedCuisine}`);
      navigate('/recommendations');
    } catch (err) {
      console.error('Analysis failed:', err);
    }
  };

  // "What Should I Eat?" One-Tap CTA Handler
  const handleOneTapEat = async () => {
    setOneTapLoading(true);
    setShowOneTapModal(true);
    try {
      const res = await fetch('/api/recommendations/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mood: selectedMood,
          budget: selectedBudget,
          cuisine: selectedCuisine,
          context: selectedContext
        })
      });
      const data = await res.json();
      if (data.success && data.data) {
        setOneTapResults(data.data.slice(0, 4));
      } else {
        setOneTapResults(featuredFoods.slice(0, 4));
      }
    } catch (err) {
      setOneTapResults(featuredFoods.slice(0, 4));
    } finally {
      setOneTapLoading(false);
    }
  };

  // Conversational Discovery Handler
  const handleSendDiscovery = async (textToSend) => {
    const message = textToSend || userDiscoveryText;
    if (!message.trim()) return;

    setDiscoveryLoading(true);
    const updatedHistory = [...discoveryHistory, { role: 'user', text: message }];
    setDiscoveryHistory(updatedHistory);
    setUserDiscoveryText('');

    try {
      const res = await fetch('/api/mood/conversational-discovery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          history: updatedHistory,
          latestUserMsg: message
        })
      });
      const data = await res.json();
      if (data.success && data.data) {
        setDiscoveryState(data.data);
      }
    } catch (err) {
      console.error('Discovery error:', err);
    } finally {
      setDiscoveryLoading(false);
    }
  };

  return (
    <div className="space-y-16 pb-20 text-slate-800 dark:text-white">
      
      {/* Hero Section */}
      <section className="relative pt-8 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-orange-500/15 via-rose-500/5 to-transparent dark:from-orange-950/40 rounded-b-[3.5rem] border-b border-orange-200/40 dark:border-zinc-800">
        <div className="max-w-6xl mx-auto space-y-8">
          
          {/* Hero Header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-orange-500/10 dark:bg-orange-400/10 border border-orange-500/30 text-orange-600 dark:text-orange-400 text-xs font-black uppercase tracking-wider neon-glow-orange">
                <Sparkles className="w-4 h-4 text-amber-500 animate-spin-slow" />
                <span>AI-Powered Food Discovery & Table Booking</span>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-black text-xs border border-emerald-500/20">
                ✨ 50,000+ Foodies Served
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight">
              What are you <span className="text-gradient">craving today?</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-semibold max-w-2xl mx-auto">
              "Your Mood. Your Taste. Your Food." Tell Mood2Food how you feel, your budget, and context — our AI instantly matches the best dishes & table reservations near you!
            </p>
          </div>

          {/* One-Tap Hero Feature Banner */}
          <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 rounded-3xl p-6 text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 transform hover:scale-[1.01] transition duration-300">
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-200 animate-bounce" />
                <span>Zero Decision Fatigue</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black">
                🍽️ What Should I Eat?
              </h2>
              <p className="text-xs sm:text-sm text-orange-100 max-w-xl font-medium">
                One tap analyzes your mood, location, time, budget & past behavior to reveal 3–5 personalized dish recommendations with transparent "WHY" explanations!
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <button
                onClick={handleOneTapEat}
                className="px-8 py-4 rounded-2xl bg-white text-orange-600 font-black text-sm shadow-lg hover:bg-orange-50 hover:scale-105 transition flex items-center justify-center gap-2"
              >
                <Utensils className="w-5 h-5 text-orange-500" />
                <span>What Should I Eat?</span>
              </button>

              <button
                onClick={() => setShowDiscoveryModal(true)}
                className="px-6 py-4 rounded-2xl bg-black/30 hover:bg-black/40 backdrop-blur-md text-white font-bold text-sm border border-white/20 flex items-center justify-center gap-2 transition"
              >
                <HelpCircle className="w-5 h-5 text-amber-300" />
                <span>I Don't Know My Mood</span>
              </button>
            </div>
          </div>

          {/* 🔮 CRAVING PREDICTION ENGINE HERO CARD (AI 3.0) */}
          <div className="p-6 rounded-3xl bg-slate-900 text-white border border-purple-500/30 shadow-2xl space-y-4 relative overflow-hidden">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-purple-500 text-white rounded-2xl">
                  <Sparkles className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase text-purple-400 tracking-wider">AI 3.0 Craving Prediction</span>
                    <span className="px-2 py-0.5 rounded-md bg-purple-500/20 text-purple-300 text-[10px] font-bold">92% Confidence</span>
                  </div>
                  <h3 className="text-xl font-black">🔮 Predicted Craving: Hot Schezwan Noodles & Soup</h3>
                </div>
              </div>
              <span className="text-xs text-purple-300 font-bold bg-purple-950/60 px-3 py-1.5 rounded-xl border border-purple-800">
                🌧️ Rainy Weather • Friday Evening
              </span>
            </div>

            <p className="text-xs text-slate-300 font-medium">
              "Based on your Friday evening food patterns and rainy weather conditions, you are 92% likely to craving warm, soothing comfort noodles or spicy soup tonight."
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                onClick={() => handleMoodSubmit('I am craving hot schezwan noodles and soup')}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow transition"
              >
                👍 Yes, that's right
              </button>
              <button
                onClick={() => handleMoodSubmit('Show me biryani options instead')}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition"
              >
                Show something else
              </button>
              <button
                onClick={() => setShowDiscoveryModal(true)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-purple-300 font-bold text-xs transition"
              >
                I'm craving something different
              </button>
            </div>
          </div>

          {/* MOOD2FOOD AI 4.0 INTELLIGENT OS COMMAND HUB */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-500/10 text-orange-600 dark:text-orange-400 font-extrabold text-xs uppercase tracking-wider rounded-full mb-1">
                  <Sparkles className="w-3.5 h-3.5" /> MOOD2FOOD AI 4.0 Command Hub
                </span>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white">Intelligent Food & Dining OS</h3>
              </div>
              <Link to="/ai-command-center" className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white dark:bg-orange-600 dark:hover:bg-orange-700 font-bold text-xs rounded-xl shadow transition">
                ⚡ Global AI Command Center
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              <Link to="/daily-food-plan" className="p-4 bg-orange-50 dark:bg-orange-950/40 hover:bg-orange-100 dark:hover:bg-orange-900/40 border border-orange-200 dark:border-orange-800/60 rounded-2xl text-center space-y-2 group transition">
                <div className="text-2xl">📅</div>
                <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-orange-600">Daily Planner</div>
              </Link>

              <Link to="/weekly-food-plan" className="p-4 bg-purple-50 dark:bg-purple-950/40 hover:bg-purple-100 dark:hover:bg-purple-900/40 border border-purple-200 dark:border-purple-800/60 rounded-2xl text-center space-y-2 group transition">
                <div className="text-2xl">📆</div>
                <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-purple-600">Weekly 7-Day</div>
              </Link>

              <Link to="/craving-center" className="p-4 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/40 border border-rose-200 dark:border-rose-800/60 rounded-2xl text-center space-y-2 group transition">
                <div className="text-2xl">🔮</div>
                <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-rose-600">Craving Center</div>
              </Link>

              <Link to="/food-companion" className="p-4 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 border border-emerald-200 dark:border-emerald-800/60 rounded-2xl text-center space-y-2 group transition">
                <div className="text-2xl">🤖</div>
                <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-600">AI Companion</div>
              </Link>

              <Link to="/restaurant-intelligence" className="p-4 bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-900/40 border border-blue-200 dark:border-blue-800/60 rounded-2xl text-center space-y-2 group transition">
                <div className="text-2xl">🏢</div>
                <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-blue-600">Restaurant Intel</div>
              </Link>

              <Link to="/surprise-me" className="p-4 bg-pink-50 dark:bg-pink-950/40 hover:bg-pink-100 dark:hover:bg-pink-900/40 border border-pink-200 dark:border-pink-800/60 rounded-2xl text-center space-y-2 group transition">
                <div className="text-2xl">🎁</div>
                <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-pink-600">Surprise Me</div>
              </Link>

              <Link to="/food-scanner" className="p-4 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/40 border border-amber-200 dark:border-amber-800/60 rounded-2xl text-center space-y-2 group transition">
                <div className="text-2xl">📸</div>
                <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-amber-600">Food Scanner</div>
              </Link>

              <Link to="/receipt-scanner" className="p-4 bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 border border-indigo-200 dark:border-indigo-800/60 rounded-2xl text-center space-y-2 group transition">
                <div className="text-2xl">🧾</div>
                <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-indigo-600">Receipt OCR</div>
              </Link>

              <Link to="/food-timeline" className="p-4 bg-teal-50 dark:bg-teal-950/40 hover:bg-teal-100 dark:hover:bg-teal-900/40 border border-teal-200 dark:border-teal-800/60 rounded-2xl text-center space-y-2 group transition">
                <div className="text-2xl">⏳</div>
                <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-teal-600">Food Timeline</div>
              </Link>

              <Link to="/food-profile" className="p-4 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/40 border border-amber-200 dark:border-amber-800/60 rounded-2xl text-center space-y-2 group transition">
                <div className="text-2xl">🧬</div>
                <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-amber-600">Taste Profile</div>
              </Link>

              <Link to="/smart-grocery" className="p-4 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 border border-emerald-200 dark:border-emerald-800/60 rounded-2xl text-center space-y-2 group transition">
                <div className="text-2xl">🛒</div>
                <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-600">Smart Grocery</div>
              </Link>

              <Link to="/dining-mode" className="p-4 bg-cyan-50 dark:bg-cyan-950/40 hover:bg-cyan-100 dark:hover:bg-cyan-900/40 border border-cyan-200 dark:border-cyan-800/60 rounded-2xl text-center space-y-2 group transition">
                <div className="text-2xl">🍽️</div>
                <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-cyan-600">Dining Mode</div>
              </Link>
            </div>
          </div>

          {/* AI 3.0 SYSTEM QUICK NAVIGATION SUITE */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
            {[
              { to: '/mood-journey', label: '❤️ Mood Journey' },
              { to: '/ai-memory', label: '🧠 AI Memory' },
              { to: '/ai-meal-builder', label: '🍱 Meal Builder' },
              { to: '/food-events', label: '🎟️ Food Events' },
              { to: '/privacy-settings', label: '🔒 Privacy' },
              { to: '/safety-center', label: '🛡️ Safety SOS' }
            ].map(link => (
              <Link
                key={link.to}
                to={link.to}
                className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center font-bold text-xs hover:border-orange-500 hover:text-orange-500 shadow-sm transition truncate"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Food Budget Planner Tracker Pill (if budget data exists or standard) */}
          {budgetData && (
            <div className="bg-emerald-500/10 dark:bg-emerald-950/30 border border-emerald-500/30 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-emerald-500 text-white rounded-xl">
                  <Wallet className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase text-emerald-700 dark:text-emerald-400">Daily Food Budget Tracker</h4>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    Spent: ₹{budgetData.daily_spent} / ₹{budgetData.daily_budget} (Remaining: <span className="text-emerald-600 dark:text-emerald-400 font-black">₹{budgetData.daily_remaining}</span>)
                  </p>
                </div>
              </div>

              <div className="w-full sm:w-48 bg-slate-200 dark:bg-slate-700 h-3 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    budgetData.is_daily_exceeded ? 'bg-red-500' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${Math.min(100, (budgetData.daily_spent / budgetData.daily_budget) * 100)}%` }}
                />
              </div>
            </div>
          )}

          {/* Interactive AI Finder Panel */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-6">
            
            {/* Occasion Dining Mode Bar */}
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 space-y-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300 block">
                ✨ Occasion Dining Mode
              </span>
              <div className="flex flex-wrap gap-2">
                {OCCASIONS.map((occ) => (
                  <button
                    key={occ.id}
                    onClick={() => {
                      setSelectedOccasion(occ.id);
                      if (occ.id === 'student') setSelectedBudget('Under ₹150 (Student)');
                      if (occ.id === 'date_night') setSelectedMood('romantic');
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      selectedOccasion === occ.id
                        ? 'bg-amber-500 text-white shadow-md'
                        : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-amber-100/50'
                    }`}
                  >
                    {occ.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 1. Mood Selection */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 block">
                  1. Select Your Current Mood
                </label>
                <button
                  onClick={() => setShowDiscoveryModal(true)}
                  className="text-xs font-bold text-orange-500 hover:underline flex items-center gap-1"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> Don't know your mood? Chat with AI
                </button>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-2">
                {MOODS.map(m => (
                  <button
                    key={m.id}
                    onClick={() => setSelectedMood(m.id)}
                    className={`p-3 rounded-2xl text-center text-xs font-bold transition-all border ${
                      selectedMood === m.id
                        ? 'bg-brand-500 text-white border-brand-500 shadow-lg shadow-brand-500/25 scale-105'
                        : 'bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700/60 hover:bg-orange-50'
                    }`}
                  >
                    <div className="text-base mb-1">{m.label.split(' ')[0]}</div>
                    <span className="truncate block">{m.label.split(' ')[1]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Context & Budget Grid */}
            <div className="grid md:grid-cols-3 gap-6 pt-2">
              
              {/* Context Selector */}
              <div>
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2 block">
                  2. Dining Context
                </label>
                <select
                  value={selectedContext}
                  onChange={e => setSelectedContext(e.target.value)}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs font-bold focus:outline-none focus:border-brand-500"
                >
                  {CONTEXTS.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Budget Selector */}
              <div>
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2 block">
                  3. Target Budget
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {BUDGETS.map(b => (
                    <button
                      key={b.label}
                      onClick={() => setSelectedBudget(b.label)}
                      className={`p-2.5 rounded-xl text-center text-[11px] font-bold border transition ${
                        selectedBudget === b.label
                          ? 'bg-brand-500 text-white border-brand-500'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cuisine Selector */}
              <div>
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2 block">
                  4. Preferred Flavor / Cuisine
                </label>
                <select
                  value={selectedCuisine}
                  onChange={e => setSelectedCuisine(e.target.value)}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs font-bold focus:outline-none focus:border-brand-500"
                >
                  {CUISINES.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

            </div>

            {/* AI Action Button & NLP Prompt Input */}
            <div className="pt-2 flex flex-col md:flex-row gap-3">
              <button
                onClick={() => handleMoodSubmit()}
                disabled={analyzing}
                className="w-full md:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-500 via-amber-500 to-rose-500 hover:from-brand-600 hover:to-rose-600 text-white font-black text-sm shadow-xl shadow-brand-500/25 flex items-center justify-center gap-2 transition-all hover:scale-105"
              >
                <Sparkles className="w-5 h-5" />
                <span>{analyzing ? 'AI Analyzing Craving...' : 'Find AI Recommendations'}</span>
              </button>

              <div className="flex-1">
                <MoodInput onSubmit={handleMoodSubmit} loading={analyzing} placeholder="Or describe in your own words (e.g., 'Stressed after work and want spicy biryani under ₹300')" />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Interactive Wheel of Food Decision Maker */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SpinFoodWheel onSelectFood={(winner) => navigate('/restaurants')} />
      </section>

      {/* Featured Recommendations Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Flame className="w-6 h-6 text-brand-500" /> Trending Cravings Near You
            </h2>
            <p className="text-xs text-slate-500 mt-1">Matched dynamically for your current appetite</p>
          </div>
          <Link to="/foods" className="text-xs font-bold text-brand-500 hover:underline flex items-center gap-1">
            View All Dishes <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {featuredFoods.map((item) => (
            <div key={item.id} className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-lg hover:shadow-2xl transition group flex flex-col justify-between">
              <div>
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase shadow-md ${
                    item.vegetarian ? 'bg-emerald-500' : 'bg-red-500'
                  }`}>
                    {item.vegetarian ? 'Pure Veg' : 'Non-Veg'}
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-amber-400 font-bold text-xs flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400" /> {item.rating || 4.8}
                  </span>
                </div>

                <div className="p-5 space-y-2">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-brand-500 transition">{item.name}</h3>
                    <span className="font-black text-brand-600 dark:text-brand-400 text-lg">₹{item.price || item.calories || 240}</span>
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-2">{item.description}</p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  onClick={() => addToCart(item)}
                  className="w-full py-2.5 bg-brand-500/10 hover:bg-brand-500 text-brand-600 hover:text-white font-bold text-xs rounded-2xl flex items-center justify-center gap-1.5 transition"
                >
                  <Plus className="w-4 h-4" /> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Top Zomato/Swiggy Style Restaurants */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Utensils className="w-6 h-6 text-brand-500" /> Top Recommended Restaurants
            </h2>
            <p className="text-xs text-slate-500 mt-1">Discover top-rated dining & order delivery</p>
          </div>
          <Link to="/restaurants" className="text-xs font-bold text-brand-500 hover:underline flex items-center gap-1">
            Explore All Restaurants <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {restaurants.map((rest) => (
            <Link
              key={rest.id}
              to={`/restaurants/${rest.id}`}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-lg hover:shadow-2xl transition group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={rest.image_url}
                  alt={rest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-emerald-500 text-white font-bold text-[10px] uppercase shadow">
                  20% OFF
                </span>
                <span className="absolute bottom-3 right-3 px-3 py-1 rounded-xl bg-black/70 backdrop-blur-md text-white font-bold text-xs flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-400" /> 25–30 mins
                </span>
              </div>

              <div className="p-5 space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="font-black text-lg text-slate-900 dark:text-white group-hover:text-brand-500 transition">{rest.name}</h3>
                  <span className="px-2 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-500 font-bold text-xs flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-emerald-500" /> {rest.rating}
                  </span>
                </div>
                <p className="text-xs text-slate-500">{rest.cuisine} • {rest.price_range || '₹250 for two'}</p>
                <p className="text-xs text-slate-400 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-brand-500" /> {rest.address || 'Salem Central'} ({rest.distance_km || 2.4} km away)
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ONE-TAP EAT MODAL */}
      {showOneTapModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full p-6 space-y-6 max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-black text-xl">🍽️ Your AI Personal Recommendations</h3>
                  <p className="text-xs text-slate-500">Selected specially based on your current mood, budget & flavor DNA</p>
                </div>
              </div>
              <button
                onClick={() => setShowOneTapModal(false)}
                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-full bg-slate-100 dark:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {oneTapLoading ? (
              <div className="py-12 text-center space-y-3">
                <Sparkles className="w-8 h-8 text-orange-500 animate-spin mx-auto" />
                <p className="font-bold text-sm">Analyzing your Mood & Craving Signals...</p>
              </div>
            ) : (
              <div className="space-y-4">
                {oneTapResults && oneTapResults.map((dish, i) => (
                  <div key={dish.id || i} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                    <div className="flex gap-3 items-center">
                      <img src={dish.image_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80'} alt={dish.name} className="w-16 h-16 rounded-xl object-cover" />
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-base">{dish.name}</h4>
                          <span className="text-xs font-black text-brand-500">₹{dish.price || dish.calories || 220}</span>
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-1">{dish.description}</p>

                        {/* EXPLICIT WHY RECOMMENDATION CALLOUT */}
                        <div className="mt-2 p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] font-bold text-amber-800 dark:text-amber-300 flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                          <span>
                            <strong>WHY:</strong> Recommended because you're feeling {selectedMood}, prefer {selectedCuisine}, and this fits your {selectedBudget} budget.
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        addToCart(dish);
                        setShowOneTapModal(false);
                      }}
                      className="px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs rounded-xl flex items-center gap-1 shrink-0"
                    >
                      <Plus className="w-4 h-4" /> Add to Order
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* CONVERSATIONAL MOOD DISCOVERY MODAL */}
      {showDiscoveryModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-orange-500 text-white rounded-xl">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-black text-lg">AI Mood Discovery Assistant</h3>
                  <p className="text-xs text-slate-500">Not sure how you feel? Express yourself naturally.</p>
                </div>
              </div>
              <button
                onClick={() => setShowDiscoveryModal(false)}
                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-full bg-slate-100 dark:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Conversation Messages */}
            <div className="space-y-3 max-h-60 overflow-y-auto p-2">
              <div className="p-3 rounded-2xl bg-orange-500/10 border border-orange-500/20 text-xs font-semibold text-orange-900 dark:text-orange-200">
                🤖 "How are you feeling right now? (e.g., 'Exhausted after college', 'Stressed with work', or 'Looking to celebrate')"
              </div>

              {discoveryHistory.map((h, i) => (
                <div key={i} className={`flex ${h.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-3 rounded-2xl max-w-[85%] text-xs font-semibold ${
                    h.role === 'user'
                      ? 'bg-brand-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                  }`}>
                    {h.text}
                  </div>
                </div>
              ))}

              {discoveryState && (
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs space-y-2">
                  <p className="font-bold text-amber-800 dark:text-amber-300">
                    💡 Inferred Mood: <span className="uppercase font-black">{discoveryState.inferredMood}</span>
                  </p>
                  <p className="text-slate-700 dark:text-slate-300">{discoveryState.nextQuestion}</p>
                  {discoveryState.quickOptions && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {discoveryState.quickOptions.map(opt => (
                        <button
                          key={opt}
                          onClick={() => {
                            handleSendDiscovery(`I prefer ${opt}`);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-amber-500/30 text-amber-700 dark:text-amber-300 font-bold hover:bg-amber-100"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
                  <p className="text-[10px] text-slate-400 pt-1 italic">{discoveryState.disclaimer}</p>
                </div>
              )}
            </div>

            {/* User Chat Input */}
            <div className="flex gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <input
                type="text"
                value={userDiscoveryText}
                onChange={e => setUserDiscoveryText(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSendDiscovery()}
                placeholder="Type how your day was..."
                className="flex-1 p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
              <button
                onClick={() => handleSendDiscovery()}
                disabled={discoveryLoading}
                className="px-4 py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs rounded-xl"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
