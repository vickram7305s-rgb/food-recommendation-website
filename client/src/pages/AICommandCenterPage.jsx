import React, { useState } from 'react';
import { Send, Zap, CheckCircle } from 'lucide-react';

export default function AICommandCenterPage() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    try {
      const res = await fetch('/api/food-brain/command-center', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });
      const json = await res.json();
      if (json.success) setResponse(json.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-8 rounded-3xl shadow-2xl mb-8 border border-indigo-900/40 relative overflow-hidden">
        <div className="relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
            <Zap className="text-amber-400 w-3.5 h-3.5" /> Global AI Command Center 4.0
          </span>
          <h1 className="text-3xl md:text-4xl font-black mb-2">Natural Language Food Orchestrator</h1>
          <p className="text-slate-300 text-sm md:text-base max-w-xl">
            Type any complex food prompt. The AI automatically parses intent, budget, dietary restrictions, companions, location, and executes the complete multi-step workflow.
          </p>
        </div>
      </div>

      {/* Input Box */}
      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm mb-8">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Enter Natural AI Command</label>
        <div className="flex flex-col md:flex-row gap-3">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. 'I have ₹700 and I'm going out with two friends tonight. One is vegetarian. Find somewhere nearby and plan what we should order.'"
            className="flex-1 px-4 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-2xl shadow-lg transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" /> {loading ? 'Orchestrating...' : 'Execute Command'}
          </button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-400 font-semibold">
          <span>Quick Examples:</span>
          <button type="button" onClick={() => setPrompt("Find dinner under ₹300.")} className="hover:text-indigo-500 underline">Dinner under ₹300</button>
          <span>•</span>
          <button type="button" onClick={() => setPrompt("Plan my meals for tomorrow.")} className="hover:text-indigo-500 underline">Plan meals for tomorrow</button>
          <span>•</span>
          <button type="button" onClick={() => setPrompt("I'm eating with three friends. One is vegetarian.")} className="hover:text-indigo-500 underline">Group dining for 3</button>
        </div>
      </form>

      {/* Response Box */}
      {response && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm space-y-6">
          <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <span className="text-xs font-bold uppercase text-indigo-600 dark:text-indigo-400">Automated Workflow</span>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">{response.workflow}</h3>
            </div>
            <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-xs rounded-full">
              ✓ Execution Complete
            </span>
          </div>

          <div className="p-4 bg-indigo-50 dark:bg-indigo-950/40 rounded-2xl border border-indigo-200 dark:border-indigo-800 text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
            💡 {response.summary}
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/40 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 font-mono text-xs text-slate-800 dark:text-slate-200 overflow-x-auto">
            <pre>{JSON.stringify(response.result, null, 2)}</pre>
          </div>
        </div>
      )}
    </div>
  );
}
