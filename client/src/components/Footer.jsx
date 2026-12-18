import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, Heart, ShieldAlert } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-zinc-300 pt-16 pb-12 border-t border-zinc-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-500 to-brand-400 flex items-center justify-center text-white">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-white">Mood to Food</span>
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed">
              An AI-powered culinary discovery platform connecting your emotional moment to tailored taste experiences.
            </p>
            <p className="text-xs text-brand-400 font-medium">
              “Your mood speaks. Your food follows.”
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-brand-400 transition-colors">Home</Link></li>
              <li><Link to="/analyze-mood" className="hover:text-brand-400 transition-colors">Analyze Mood</Link></li>
              <li><Link to="/recommendations" className="hover:text-brand-400 transition-colors">Food Recommendations</Link></li>
              <li><Link to="/foods" className="hover:text-brand-400 transition-colors">Food Catalog</Link></li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Features</h4>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>Natural Language Mood NLP</li>
              <li>Hybrid Recommendation Engine</li>
              <li>Allergen & Dietary Protection</li>
              <li>Mood Journey Analytics</li>
            </ul>
          </div>

          {/* Non-Medical Disclaimer */}
          <div className="bg-zinc-800/60 p-5 rounded-2xl border border-zinc-700/50 space-y-2">
            <div className="flex items-center space-x-2 text-amber-400">
              <ShieldAlert className="w-5 h-5 flex-shrink-0" />
              <h5 className="font-semibold text-xs uppercase tracking-wider">Medical Disclaimer</h5>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Recommendations are framed strictly as mood-associated taste preferences and culinary suggestions. This application does not diagnose, treat, or cure mental health or medical conditions.
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Mood to Food. Designed & Developed for Developer Portfolio.</p>
          <div className="flex items-center space-x-1 mt-4 md:mt-0">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-brand-500 fill-brand-500" />
            <span>using React, Node.js & AI/NLP</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
