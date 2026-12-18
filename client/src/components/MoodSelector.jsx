import React from 'react';

const MOOD_OPTIONS = [
  { id: 'happy', label: 'Happy', emoji: '😊', bg: 'hover:bg-amber-100 hover:text-amber-700 dark:hover:bg-amber-900/30' },
  { id: 'relaxed', label: 'Relaxed', emoji: '😌', bg: 'hover:bg-emerald-100 hover:text-emerald-700 dark:hover:bg-emerald-900/30' },
  { id: 'stressed', label: 'Stressed', emoji: '😫', bg: 'hover:bg-orange-100 hover:text-orange-700 dark:hover:bg-orange-900/30' },
  { id: 'tired', label: 'Tired', emoji: '😴', bg: 'hover:bg-purple-100 hover:text-purple-700 dark:hover:bg-purple-900/30' },
  { id: 'excited', label: 'Excited', emoji: '🤩', bg: 'hover:bg-yellow-100 hover:text-yellow-700 dark:hover:bg-yellow-900/30' },
  { id: 'sad', label: 'Sad', emoji: '😢', bg: 'hover:bg-blue-100 hover:text-blue-700 dark:hover:bg-blue-900/30' },
  { id: 'neutral', label: 'Neutral', emoji: '😐', bg: 'hover:bg-zinc-200 hover:text-zinc-800 dark:hover:bg-zinc-700' },
  { id: 'angry', label: 'Angry', emoji: '😡', bg: 'hover:bg-red-100 hover:text-red-700 dark:hover:bg-red-900/30' },
  { id: 'bored', label: 'Bored', emoji: '🤔', bg: 'hover:bg-teal-100 hover:text-teal-700 dark:hover:bg-teal-900/30' }
];

export default function MoodSelector({ selectedMood, onSelectMood }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 py-4">
      {MOOD_OPTIONS.map((mood) => {
        const isSelected = selectedMood === mood.id;
        return (
          <button
            key={mood.id}
            type="button"
            onClick={() => onSelectMood(mood.id)}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-sm font-semibold transition-all transform active:scale-95 ${
              isSelected
                ? 'bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-lg shadow-brand-500/30 scale-105 ring-2 ring-brand-300 dark:ring-brand-700'
                : `bg-white/80 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700/60 ${mood.bg}`
            }`}
          >
            <span className="text-xl">{mood.emoji}</span>
            <span>{mood.label}</span>
          </button>
        );
      })}
    </div>
  );
}
