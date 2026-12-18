import React from 'react';
import { Sparkles, Code, Cpu, Database, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const AboutProjectPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
          <Code className="w-3.5 h-3.5 text-emerald-400" />
          <span>Portfolio Technical Documentation</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100">
          Mood to Food — System Architecture & Engineering
        </h1>
        <p className="text-sm text-slate-400 max-w-xl mx-auto">
          An overview of the design patterns, AI scoring formulas, and full-stack software engineering decisions.
        </p>
      </div>

      {/* Tech Stack Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-100">Python FastAPI Backend</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Asynchronous Python 3.11+ API microservice powered by Pydantic V2 schemas for strict payload validation and SQLAlchemy 2.0 ORM for database queries.
          </p>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
            <Code className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-100">React + TypeScript Frontend</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Single Page Application built with Vite 5, Tailwind CSS 3.4 glassmorphism design system, Lucide React icons, and Recharts analytics.
          </p>
        </div>

      </div>

      {/* Mathematical Scoring Section */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-emerald-400" /> Multi-Factor Recommendation Formula
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          Every candidate dish in the database is evaluated against the user's emotional input, dietary constraints, and prep preferences using a weighted multi-dimensional vector formula:
        </p>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300 overflow-x-auto">
          Score = (w_mood × S_mood) + (w_nutr × S_nutr) + (w_time × S_time) + (w_spice × S_spice)
        </div>

        <ul className="space-y-2 text-xs text-slate-400">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span><strong>Hard Exclusion Pre-Filter:</strong> If any food item contains a configured user allergen, its score is immediately forced to 0.0 and removed from candidate pools.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span><strong>Multi-Emotion NLP Analysis:</strong> Maps natural language text or voice transcriptions to primary/secondary emotional states, intensity percentages (10%-100%), and bio-chemical nutrient requirements.</span>
          </li>
        </ul>
      </div>

    </div>
  );
};
