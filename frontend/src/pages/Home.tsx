import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useMood } from '../context/MoodContext';
import { MoodSelector } from '../components/MoodSelector';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Brain,
  Utensils,
  Cpu,
  BarChart3,
  BookOpen,
  Calendar,
  Flame,
  CheckCircle
} from 'lucide-react';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { analyzeAndFetchRecommendations } = useMood();

  const handlePresetSelect = (prompt: string) => {
    analyzeAndFetchRecommendations(prompt);
    navigate('/recommendations');
  };

  return (
    <div className="space-y-20 pb-16">
      
      {/* HERO SECTION */}
      <section className="relative pt-12 pb-16 text-center space-y-8 overflow-hidden">
        {/* Glow backdrop shapes */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-emerald-500/20 via-teal-500/10 to-indigo-500/20 blur-[120px] rounded-full pointer-events-none -z-10" />

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold shadow-sm animate-bounce">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span>Next-Gen Portfolio AI Project</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-100 tracking-tight max-w-4xl mx-auto leading-[1.15]">
          Your Mood Speaks. <br />
          <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
            Your Food Follows.
          </span>
        </h1>

        <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
          An advanced AI-powered culinary companion. Express how you feel through text, voice, or emotions—and get scientifically matched, personalized meals instantly.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Link
            to="/analyze"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-extrabold text-base shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
          >
            <Sparkles className="w-5 h-5 text-slate-950 fill-current" />
            <span>Launch AI Mood Engine</span>
            <ArrowRight className="w-5 h-5" />
          </Link>

          <Link
            to="/ai-lab"
            className="w-full sm:w-auto px-6 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-bold text-base border border-slate-700/80 flex items-center justify-center gap-2 transition-all"
          >
            <Cpu className="w-5 h-5 text-emerald-400" />
            <span>Explore AI Lab & Architecture</span>
          </Link>
        </div>

        {/* Highlight Pills */}
        <div className="pt-6 flex flex-wrap justify-center gap-6 text-xs font-semibold text-slate-400">
          <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-400" /> Multi-Emotion NLP</span>
          <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-400" /> Hard Allergy Filter</span>
          <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-400" /> Multi-Factor Scoring</span>
          <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-400" /> Adaptive Weekly Planner</span>
        </div>
      </section>

      {/* QUICK PRESET MOOD GRID */}
      <section className="max-w-7xl mx-auto px-4">
        <MoodSelector onSelectMood={handlePresetSelect} />
      </section>

      {/* FEATURE CAROUSEL / CARDS GRID */}
      <section className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-100">
            Portfolio-Grade Capabilities
          </h2>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">
            Built from scratch with Python FastAPI, Pydantic V2, SQLAlchemy 2.0, and modern React TypeScript.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-emerald-500/30 transition-all space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Brain className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-100">AI Mood Analysis</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Detects primary and secondary emotions, intensity score, confidence index, and safety triggers from natural text or voice.
            </p>
            <Link to="/analyze" className="text-xs font-semibold text-emerald-400 hover:underline inline-flex items-center gap-1">
              Try Mood Analysis <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Card 2 */}
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-emerald-500/30 transition-all space-y-4">
            <div className="w-12 h-12 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center">
              <Utensils className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-100">Multi-Factor Scoring</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Calculates recommendation scores based on emotional match, bio-nutritional fit, preparation convenience, and strict dietary safety.
            </p>
            <Link to="/recommendations" className="text-xs font-semibold text-emerald-400 hover:underline inline-flex items-center gap-1">
              View Recommendations <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Card 3 */}
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-emerald-500/30 transition-all space-y-4">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-100">Pantry Recipe Matcher</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Input ingredients in your fridge/pantry to find high-protein, mood-enhancing dishes with missing ingredient highlights.
            </p>
            <Link to="/pantry" className="text-xs font-semibold text-emerald-400 hover:underline inline-flex items-center gap-1">
              Match Pantry Items <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Card 4 */}
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-emerald-500/30 transition-all space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-100">Adaptive Meal Planner</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Auto-generate 7-day culinary schedules customized to anticipated high-stress, low-energy, or focused work days.
            </p>
            <Link to="/planner" className="text-xs font-semibold text-emerald-400 hover:underline inline-flex items-center gap-1">
              Open Planner <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Card 5 */}
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-emerald-500/30 transition-all space-y-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-100">Mood Journey Analytics</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Track emotional trends, serotonin-boosting foods, and nutritional macro distributions over time with interactive charts.
            </p>
            <Link to="/journey" className="text-xs font-semibold text-emerald-400 hover:underline inline-flex items-center gap-1">
              View Analytics <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Card 6 */}
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-emerald-500/30 transition-all space-y-4">
            <div className="w-12 h-12 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-100">Safety & Governance</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Medical disclaimer framing, zero data selling, and safety filters that trigger supportive resources if extreme distress is detected.
            </p>
            <Link to="/privacy" className="text-xs font-semibold text-emerald-400 hover:underline inline-flex items-center gap-1">
              Privacy Center <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      </section>

      {/* TECH STACK FOOTER BANNER */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="glass-panel p-8 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-slate-100">Looking for Technical Architecture?</h3>
            <p className="text-xs text-slate-400 max-w-xl">
              Check out the system specs, OpenAPI schemas, multi-emotion classification rules, and database schema documentation.
            </p>
          </div>
          <Link
            to="/about"
            className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-bold border border-slate-700 transition-colors whitespace-nowrap"
          >
            Read System Specs & Portfolio Docs
          </Link>
        </div>
      </section>

    </div>
  );
};
