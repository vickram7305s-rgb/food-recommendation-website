import React from 'react';
import { Sparkles, Flame } from 'lucide-react';

interface PresetMood {
  id: string;
  name: string;
  emoji: string;
  description: string;
  gradient: string;
  defaultPrompt: string;
}

const PRESET_MOODS: PresetMood[] = [
  {
    id: 'stressed',
    name: 'Stressed / Overwhelmed',
    emoji: '😫',
    description: 'Seeking warm, comforting, magnesium-rich foods to soothe tension.',
    gradient: 'from-amber-500/20 via-orange-500/10 to-rose-500/20 border-amber-500/30 text-amber-300',
    defaultPrompt: 'I feel stressed out and overwhelmed after a long day. I need comforting food.'
  },
  {
    id: 'exhausted',
    name: 'Exhausted / Low Energy',
    emoji: '😴',
    description: 'Needs complex carbohydrates & iron for sustained energy without crash.',
    gradient: 'from-indigo-500/20 via-purple-500/10 to-slate-500/20 border-indigo-500/30 text-indigo-300',
    defaultPrompt: 'I am completely exhausted and running on empty. What food will give me clean energy?'
  },
  {
    id: 'sad',
    name: 'Sad / Low Mood',
    emoji: '🌧️',
    description: 'Boosts serotonin with rich textures, dark chocolate, and warm broths.',
    gradient: 'from-sky-500/20 via-blue-500/10 to-indigo-500/20 border-sky-500/30 text-sky-300',
    defaultPrompt: 'Feeling down today. Looking for something cozy and mood-boosting.'
  },
  {
    id: 'anxious',
    name: 'Anxious / Restless',
    emoji: '⚡',
    description: 'Calming foods high in L-theanine, omega-3, and low caffeine.',
    gradient: 'from-teal-500/20 via-emerald-500/10 to-cyan-500/20 border-teal-500/30 text-teal-300',
    defaultPrompt: 'My mind is racing and I feel anxious. I need something grounding and light.'
  },
  {
    id: 'energetic',
    name: 'Energetic / Hyped',
    emoji: '🚀',
    description: 'High protein, vibrant fresh flavors to maintain peak physical momentum.',
    gradient: 'from-emerald-500/20 via-green-500/10 to-lime-500/20 border-emerald-500/30 text-emerald-300',
    defaultPrompt: 'Feeling energetic and motivated! I want a fresh, high-protein bowl or meal.'
  },
  {
    id: 'joyful',
    name: 'Joyful / Celebrating',
    emoji: '🎉',
    description: 'Indulgent, colorful, and fun social dishes to match happiness.',
    gradient: 'from-pink-500/20 via-rose-500/10 to-yellow-500/20 border-pink-500/30 text-pink-300',
    defaultPrompt: 'In a great mood today and celebrating a win! What gourmet meal fits the occasion?'
  },
  {
    id: 'focused',
    name: 'Focused / Deep Work',
    emoji: '🧠',
    description: 'Nootropic-rich brain food (avocado, salmon, berries, green tea).',
    gradient: 'from-cyan-500/20 via-sky-500/10 to-blue-500/20 border-cyan-500/30 text-cyan-300',
    defaultPrompt: 'I am doing heavy mental work today and need brain food for focus.'
  },
  {
    id: 'comfort_seeking',
    name: 'Comfort-Seeking',
    emoji: '🍲',
    description: 'Hearty stews, melted cheese, warm pasta, and cozy childhood flavors.',
    gradient: 'from-yellow-500/20 via-amber-500/10 to-orange-500/20 border-yellow-500/30 text-yellow-300',
    defaultPrompt: 'I want pure comfort food that feels like a hug in a bowl.'
  }
];

interface MoodSelectorProps {
  onSelectMood: (prompt: string, moodName: string) => void;
  selectedMoodName?: string;
}

export const MoodSelector: React.FC<MoodSelectorProps> = ({ onSelectMood, selectedMoodName }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          Or Choose A Preset Emotional State
        </h3>
        <span className="text-xs text-slate-500">Click to instantly populate engine</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {PRESET_MOODS.map((m) => {
          const isSelected = selectedMoodName === m.id || selectedMoodName === m.name;
          return (
            <button
              key={m.id}
              onClick={() => onSelectMood(m.defaultPrompt, m.id)}
              className={`p-3.5 rounded-xl text-left border transition-all duration-300 relative overflow-hidden group ${
                isSelected
                  ? 'bg-slate-800 border-emerald-500 ring-2 ring-emerald-500/40 shadow-lg shadow-emerald-500/10'
                  : `bg-slate-900/60 hover:bg-slate-800/80 border-slate-800 hover:border-slate-700`
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl group-hover:scale-125 transition-transform duration-300">
                  {m.emoji}
                </span>
                {isSelected && (
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                )}
              </div>
              <h4 className="text-xs font-bold text-slate-100 group-hover:text-emerald-300 transition-colors">
                {m.name}
              </h4>
              <p className="text-[10px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                {m.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
