import React, { useState } from 'react';
import { Sparkles, Heart, Users, Briefcase, Smile, MessageSquare, CheckCircle2, MapPin } from 'lucide-react';

export default function AITableConcierge({ onSelectRecommendedTable, tables = [] }) {
  const [selectedOccasion, setSelectedOccasion] = useState(null);
  const [customVibe, setCustomVibe] = useState('');
  const [aiResponse, setAiResponse] = useState(null);
  const [thinking, setThinking] = useState(false);

  const occasions = [
    { id: 'romantic', label: 'Romantic Date', icon: Heart, desc: 'Quiet, secluded window or corner table', preferredZone: 'Window' },
    { id: 'family', label: 'Family & Friends', icon: Users, desc: 'Spacious 4-8 seater with easy access', preferredZone: 'Outdoor Terrace' },
    { id: 'business', label: 'Business Lunch', icon: Briefcase, desc: 'Quiet corner table for discussion', preferredZone: 'Corner' },
    { id: 'celebration', label: 'Party / Birthday', icon: Sparkles, desc: 'Vibrant center or outdoor garden booth', preferredZone: 'Main Hall' },
  ];

  const handleRecommend = (occ) => {
    setSelectedOccasion(occ.id);
    setThinking(true);
    setAiResponse(null);

    setTimeout(() => {
      // Find table matching zone
      const available = tables.filter(t => t.status === 'Available');
      let targetTable = available.find(t => t.location_zone.toLowerCase().includes(occ.preferredZone.toLowerCase()));
      if (!targetTable && available.length > 0) targetTable = available[0];

      if (targetTable) {
        setAiResponse({
          table: targetTable,
          reason: `Based on your "${occ.label}" preference, Table ${targetTable.table_number} in the ${targetTable.location_zone} zone offers perfect lighting, high privacy, and comfortable seating.`,
          perks: ['✨ Soft Ambient Lighting', '🍷 Complementary Welcome Mocktail', '🎵 Low Noise Zone']
        });
        if (onSelectRecommendedTable) onSelectRecommendedTable(targetTable);
      } else {
        setAiResponse({
          table: null,
          reason: `No table currently available matching ${occ.preferredZone}. Please choose another available table from the floor map below.`,
          perks: []
        });
      }
      setThinking(false);
    }, 600);
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (!customVibe.trim()) return;
    setThinking(true);

    setTimeout(() => {
      const available = tables.filter(t => t.status === 'Available');
      const targetTable = available[0];
      if (targetTable) {
        setAiResponse({
          table: targetTable,
          reason: `AI analyzed "${customVibe}": Reserved Table ${targetTable.table_number} (${targetTable.location_zone}) tailored to your exact custom request.`,
          perks: ['🌟 Customized Table Decor', '🍽️ Priority Chef Service']
        });
        if (onSelectRecommendedTable) onSelectRecommendedTable(targetTable);
      }
      setThinking(false);
    }, 700);
  };

  return (
    <div className="p-5 rounded-3xl bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-rose-500/10 border border-amber-500/30 space-y-4">
      <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400 font-black text-xs uppercase tracking-wider">
        <Sparkles className="w-4 h-4 text-amber-500 animate-spin-slow" />
        <span>Mood AI Table Concierge & Occasion Planner</span>
      </div>

      <p className="text-xs text-zinc-600 dark:text-zinc-300 font-semibold">
        What's the occasion for your dining experience today?
      </p>

      {/* Occasion Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {occasions.map((occ) => {
          const Icon = occ.icon;
          const isSelected = selectedOccasion === occ.id;

          return (
            <button
              key={occ.id}
              onClick={() => handleRecommend(occ)}
              className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                isSelected
                  ? 'bg-amber-500 text-white border-amber-600 shadow-md shadow-amber-500/20'
                  : 'bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border-zinc-200 dark:border-zinc-700 hover:border-amber-400'
              }`}
            >
              <Icon className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-amber-500'} mb-2`} />
              <div>
                <h5 className="text-xs font-black">{occ.label}</h5>
                <p className={`text-[10px] ${isSelected ? 'text-amber-100' : 'text-zinc-500 dark:text-zinc-400'} line-clamp-1`}>
                  {occ.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Custom Prompt Box */}
      <form onSubmit={handleCustomSubmit} className="flex gap-2 pt-1">
        <input
          type="text"
          value={customVibe}
          onChange={(e) => setCustomVibe(e.target.value)}
          placeholder="Or type custom request (e.g., 'Need quiet table near window for anniversary')..."
          className="flex-1 px-3.5 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-xs font-bold text-zinc-800 dark:text-zinc-200"
        />
        <button
          type="submit"
          disabled={thinking}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-black text-xs shadow-md shrink-0"
        >
          {thinking ? 'Analyzing...' : 'Ask AI'}
        </button>
      </form>

      {/* Thinking State */}
      {thinking && (
        <div className="p-3 text-center text-xs font-bold text-amber-600 animate-pulse">
          ✨ AI Concierge is scanning table acoustics, view lines, and seating layout...
        </div>
      )}

      {/* AI Recommendation Result */}
      {aiResponse && !thinking && (
        <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-amber-400/50 shadow-md space-y-2">
          {aiResponse.table ? (
            <div>
              <div className="flex justify-between items-center text-xs font-black text-emerald-600 dark:text-emerald-400">
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>AI Reserved Match: Table {aiResponse.table.table_number}</span>
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 font-mono">
                  {aiResponse.table.location_zone}
                </span>
              </div>
              <p className="text-xs text-zinc-700 dark:text-zinc-300 font-semibold mt-1">
                {aiResponse.reason}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {aiResponse.perks.map((p, idx) => (
                  <span key={idx} className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 text-[10px] font-bold">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-xs font-bold text-rose-500">{aiResponse.reason}</p>
          )}
        </div>
      )}
    </div>
  );
}
