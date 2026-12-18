import React from 'react';
import { Layers, Database, Cpu, ShieldCheck, Sparkles, Code2, BookOpen } from 'lucide-react';

export default function AboutProjectPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-bold uppercase tracking-wider">
          <BookOpen className="w-4 h-4" />
          <span>Portfolio Technical Showcase</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-zinc-900 dark:text-zinc-100">
          About Mood to Food Architecture
        </h1>
        <p className="text-base text-zinc-600 dark:text-zinc-300 max-w-2xl mx-auto leading-relaxed">
          A deep dive into the system design, recommendation algorithm math, NLP emotion classifier, database schemas, and engineering decisions powering this AI application.
        </p>
      </div>

      {/* Problem & Solution Card */}
      <div className="glass-panel p-8 rounded-3xl space-y-4 border-l-8 border-l-brand-500">
        <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-brand-500" />
          <span>Problem & Solution Statement</span>
        </h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed font-medium">
          Traditional food recommendation apps rely heavily on past transactional search history or basic popularity rankings. <strong>Mood to Food</strong> bridges the gap between daily emotional states and culinary discovery, allowing users to express how they feel through natural language or quick mood tag selection.
        </p>
      </div>

      {/* Algorithm Math Formula */}
      <div className="glass-panel p-8 rounded-3xl space-y-4">
        <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center space-x-2">
          <Cpu className="w-5 h-5 text-emerald-500" />
          <span>Multi-Factor Recommendation Algorithm</span>
        </h3>
        <div className="p-4 rounded-2xl bg-zinc-900 text-amber-400 font-mono text-xs overflow-x-auto">
          Match Score = 0.35 * S_mood + 0.20 * S_diet + 0.15 * S_cuisine + 0.15 * S_history + 0.10 * S_nutrition + 0.05 * S_rating
        </div>
        <ul className="text-xs space-y-2 text-zinc-600 dark:text-zinc-300">
          <li>• <strong>Hard Constraint Exclusions:</strong> Strict dietary restrictions (Vegetarian, Vegan) and user allergens immediately filter out non-compliant food items prior to scoring.</li>
          <li>• <strong>Transparent Reasoning ("Why This?"):</strong> Every food recommendation card displays an explicit breakdown of why it was selected.</li>
        </ul>
      </div>

      {/* Tech Stack Specs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-3xl space-y-2">
          <Layers className="w-6 h-6 text-brand-500" />
          <h4 className="font-bold text-base">Frontend</h4>
          <p className="text-xs text-zinc-500">React 18, Vite, Tailwind CSS, Lucide Icons, Recharts Analytics.</p>
        </div>
        <div className="glass-card p-6 rounded-3xl space-y-2">
          <Code2 className="w-6 h-6 text-emerald-500" />
          <h4 className="font-bold text-base">Backend REST API</h4>
          <p className="text-xs text-zinc-500">Node.js v24 Express server, JWT authentication, bcryptjs.</p>
        </div>
        <div className="glass-card p-6 rounded-3xl space-y-2">
          <Database className="w-6 h-6 text-amber-500" />
          <h4 className="font-bold text-base">Database Engine</h4>
          <p className="text-xs text-zinc-500">Native node:sqlite embedded SQLite database with zero binary dependencies.</p>
        </div>
      </div>

    </div>
  );
}
