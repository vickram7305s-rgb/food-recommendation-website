import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShieldAlert, Heart, Github, Linkedin, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-slate-800/80 bg-slate-950/90 text-slate-400 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
        
        {/* Col 1: Brand & Tagline */}
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-lg font-bold text-slate-100">Mood to Food</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            "Your mood speaks. Your food follows." Production-grade portfolio application combining multi-emotion NLP, hard allergy filters, and nutritional alignment.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
              <Github className="w-4 h-4" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Col 2: Navigation */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">Features</h4>
          <ul className="space-y-2 text-xs">
            <li><Link to="/analyze" className="hover:text-emerald-400 transition-colors">Mood Engine & Voice Input</Link></li>
            <li><Link to="/recommendations" className="hover:text-emerald-400 transition-colors">Personalized Recommendations</Link></li>
            <li><Link to="/pantry" className="hover:text-emerald-400 transition-colors">Pantry Recipe Match</Link></li>
            <li><Link to="/planner" className="hover:text-emerald-400 transition-colors">Adaptive Meal Planner</Link></li>
            <li><Link to="/journey" className="hover:text-emerald-400 transition-colors">Mood & Food Journey Analytics</Link></li>
          </ul>
        </div>

        {/* Col 3: Portfolio & Architecture */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">System & Specs</h4>
          <ul className="space-y-2 text-xs">
            <li><Link to="/ai-lab" className="hover:text-emerald-400 transition-colors">Live AI Engine Inspector</Link></li>
            <li><Link to="/about" className="hover:text-emerald-400 transition-colors">System Architecture & Specs</Link></li>
            <li><Link to="/privacy" className="hover:text-emerald-400 transition-colors">Privacy & Data Governance</Link></li>
            <li><a href="/api/v1/openapi.json" target="_blank" rel="noreferrer" className="hover:text-emerald-400 transition-colors flex items-center gap-1">FastAPI OpenAPI Spec <ExternalLink className="w-3 h-3" /></a></li>
          </ul>
        </div>

        {/* Col 4: Medical Disclaimer Box */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">Safety & Disclaimer</h4>
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-200/90 leading-relaxed flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-amber-300 block mb-0.5">Medical Disclaimer</span>
              Mood to Food offers dietary recommendations strictly for mood preference & lifestyle enjoyment. It is NOT a clinical diagnostic tool or psychological therapy.
            </div>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <div>
          © {new Date().getFullYear()} Mood to Food AI Inc. Built with Python FastAPI, React 18 & TypeScript.
        </div>
        <div className="flex items-center gap-1 text-slate-400">
          Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" /> for modern software engineering portfolios.
        </div>
      </div>
    </footer>
  );
};
