import React, { useState, useEffect } from 'react';
import { CheckCircle, Clock, Play, Check } from 'lucide-react';

export default function CookModePage() {
  const [recipeName, setRecipeName] = useState('Paneer Butter Masala');
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState({});

  useEffect(() => {
    fetch('/api/food-brain/cook-mode', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ recipeName })
    })
      .then(res => res.json())
      .then(json => {
        if (json.success) setSteps(json.data.steps);
      });
  }, [recipeName]);

  const toggleDone = (idx) => {
    setCompletedSteps(prev => ({ ...prev, [idx]: true }));
    if (idx < steps.length - 1) {
      setCurrentStep(idx + 1);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white p-8 rounded-3xl shadow-xl mb-8">
        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          Cooking Assistant Mode 4.0
        </span>
        <h1 className="text-3xl font-black">Interactive Step-by-Step Cooking</h1>
        <p className="text-emerald-100 text-sm mt-1">Guided recipe workflow with active step tracking and built-in timers.</p>
      </div>

      {steps.length > 0 && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm space-y-6">
          <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-4">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">{recipeName}</h2>
            <span className="text-xs font-bold text-emerald-600">Step {currentStep + 1} of {steps.length}</span>
          </div>

          <div className="space-y-4">
            {steps.map((st, i) => {
              const isDone = completedSteps[i];
              const isCurrent = currentStep === i;
              return (
                <div key={i} className={`p-6 rounded-2xl border transition-all ${
                  isCurrent ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 ring-2 ring-emerald-500/20' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 opacity-70'
                }`}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                      Step {st.stepNumber}: {st.title}
                    </span>
                    {st.timerSeconds > 0 && (
                      <span className="text-xs font-bold text-slate-500">⏱️ {st.timerSeconds}s timer</span>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white mb-4 leading-relaxed">{st.description}</p>
                  <button
                    onClick={() => toggleDone(i)}
                    disabled={isDone}
                    className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                      isDone ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                  >
                    {isDone ? '✓ Completed' : 'Mark Step Done'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
