import React, { useState, useEffect } from 'react';
import { Accessibility, Eye, Volume2, Sliders, Check } from 'lucide-react';

export default function AccessibilityBar() {
  const [highContrast, setHighContrast] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (highContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }

    if (reducedMotion) {
      document.documentElement.classList.add('reduced-motion');
    } else {
      document.documentElement.classList.remove('reduced-motion');
    }
  }, [highContrast, reducedMotion]);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-all flex items-center gap-1.5 text-xs font-semibold"
        title="Accessibility Settings"
        aria-label="Toggle Accessibility Menu"
      >
        <Accessibility size={18} className="text-emerald-400" />
        <span className="hidden md:inline">Accessibility</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-2xl z-50 space-y-3 text-xs">
          <div className="flex justify-between items-center pb-2 border-b border-slate-800">
            <span className="font-bold text-white flex items-center gap-1.5">
              <Accessibility size={16} className="text-emerald-400" /> Accessibility Controls
            </span>
          </div>

          <label className="flex items-center justify-between cursor-pointer p-2 rounded-xl hover:bg-slate-800/60 transition-all">
            <span className="text-slate-300 flex items-center gap-2">
              <Eye size={16} className="text-cyan-400" /> High Contrast
            </span>
            <input
              type="checkbox"
              checked={highContrast}
              onChange={e => setHighContrast(e.target.checked)}
              className="accent-emerald-500 w-4 h-4"
            />
          </label>

          <label className="flex items-center justify-between cursor-pointer p-2 rounded-xl hover:bg-slate-800/60 transition-all">
            <span className="text-slate-300 flex items-center gap-2">
              <Motion size={16} className="text-amber-400" /> Reduced Motion
            </span>
            <input
              type="checkbox"
              checked={reducedMotion}
              onChange={e => setReducedMotion(e.target.checked)}
              className="accent-emerald-500 w-4 h-4"
            />
          </label>
        </div>
      )}
    </div>
  );
}
