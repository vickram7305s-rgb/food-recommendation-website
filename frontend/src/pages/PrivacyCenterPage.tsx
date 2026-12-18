import React, { useState } from 'react';
import { ShieldCheck, ShieldAlert, Lock, Trash2, CheckCircle2 } from 'lucide-react';

export const PrivacyCenterPage: React.FC = () => {
  const [cleared, setCleared] = useState(false);

  const handleClearData = () => {
    localStorage.removeItem('m2f_token');
    localStorage.removeItem('m2f_high_contrast');
    localStorage.removeItem('m2f_font_size');
    setCleared(true);
    setTimeout(() => setCleared(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-rose-400" />
          <span>Data Governance & Safety Standards</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100">
          Privacy & Medical Disclaimer Center
        </h1>
        <p className="text-sm text-slate-400 max-w-xl mx-auto">
          Transparency in how we handle emotional inputs, dietary allergy safety, and privacy protections.
        </p>
      </div>

      {/* Prominent Medical Disclaimer Card */}
      <div className="glass-panel p-6 rounded-2xl border border-amber-500/30 space-y-4 bg-amber-500/5">
        <div className="flex items-center gap-3">
          <ShieldAlert className="w-6 h-6 text-amber-400 shrink-0" />
          <h2 className="text-lg font-bold text-amber-300">Important Medical Disclaimer</h2>
        </div>
        <div className="text-xs text-slate-300 space-y-2 leading-relaxed">
          <p>
            <strong>Mood to Food is a lifestyle, wellness, and culinary discovery tool.</strong> It provides personalized food suggestions based on emotional moods, nutritional profiles, and culinary preferences.
          </p>
          <p>
            It is <strong>NOT</strong> a clinical diagnostic system, medical treatment, or mental health therapy replacement. If you are experiencing severe psychological distress or eating disorders, please seek guidance from a licensed healthcare professional.
          </p>
        </div>
      </div>

      {/* Data Principles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
            <Lock className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-100">Zero Data Monetization</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            We never sell, rent, or commercialize your personal mood history or dietary preferences. All emotional NLP inputs remain strictly within your session.
          </p>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-100">Hard Allergy Exclusion</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Allergies configured in your profile are strictly enforced at the database scoring level to ensure food safety before recommendations are returned.
          </p>
        </div>

      </div>

      {/* Data Erase Action */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-base font-bold text-slate-100">Local Cache & Session Control</h3>
        <p className="text-xs text-slate-400">
          Wipe locally stored JWT tokens, theme preferences, and cached session data instantly.
        </p>

        {cleared && (
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Local session data cleared successfully.</span>
          </div>
        )}

        <button
          onClick={handleClearData}
          className="px-5 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold flex items-center gap-2 transition-colors"
        >
          <Trash2 className="w-4 h-4 text-rose-400" />
          <span>Wipe All Local Storage Data</span>
        </button>
      </div>

    </div>
  );
};
