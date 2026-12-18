import React, { useState } from 'react';
import { Sparkles, ArrowRight, Lightbulb } from 'lucide-react';

const SUGGESTED_PROMPTS = [
  "I had a long day at work and want something comforting.",
  "Feeling energetic after my workout and want a fresh meal!",
  "Feeling sleepy and low energy, need a quick boost.",
  "Rainy cozy evening, craving something warm and soothing.",
  "A bit bored and annoyed, want spicy crunchy street food!"
];

export default function MoodInput({ onSubmit, loading, initialText = '' }) {
  const [text, setText] = useState(initialText);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() && !loading) {
      onSubmit(text.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto space-y-4">
      <div className="relative group">
        <textarea
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="How are you feeling today? Tell us in your own words... (e.g., 'I had a hectic day and need warm comfort food')"
          className="w-full p-5 rounded-3xl bg-white/90 dark:bg-zinc-800/90 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 border-2 border-brand-200/60 dark:border-zinc-700 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 outline-none transition-all text-base sm:text-lg shadow-xl shadow-brand-500/5 resize-none"
        />

        <button
          type="submit"
          disabled={!text.trim() || loading}
          className="mt-3 sm:mt-0 sm:absolute sm:right-3 sm:bottom-3.5 w-full sm:w-auto px-7 py-3 rounded-2xl bg-gradient-to-r from-brand-500 via-brand-600 to-amber-500 hover:from-brand-600 hover:to-amber-600 text-white font-bold text-base shadow-lg shadow-brand-500/30 hover:shadow-brand-500/40 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 transition-all"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Analyzing Mood...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-amber-200" />
              <span>Analyze My Mood</span>
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </div>

      {/* Suggested Prompt Chips */}
      <div className="pt-2">
        <div className="flex items-center space-x-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-2">
          <Lightbulb className="w-4 h-4 text-amber-500" />
          <span>Need inspiration? Try clicking one of these:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_PROMPTS.map((prompt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setText(prompt)}
              className="text-xs px-3 py-1.5 rounded-xl bg-brand-50 dark:bg-zinc-800 text-brand-700 dark:text-brand-300 hover:bg-brand-100 dark:hover:bg-zinc-700 border border-brand-200/50 dark:border-zinc-700/60 transition-colors text-left"
            >
              “{prompt}”
            </button>
          ))}
        </div>
      </div>
    </form>
  );
}
