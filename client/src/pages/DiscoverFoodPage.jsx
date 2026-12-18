import React, { useState, useEffect } from 'react';
import { Compass, Gift, Zap } from 'lucide-react';

export default function DiscoverFoodPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/food-brain/discover')
      .then(res => res.json())
      .then(json => {
        if (json.success) setData(json.data);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-8 rounded-3xl shadow-xl mb-8">
        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          Food Exploration Engine 4.0
        </span>
        <h1 className="text-3xl font-black">Discover New Flavors</h1>
        <p className="text-emerald-100 text-sm mt-1">Introduces you to exciting unfamiliar cuisines while matching your core spice & budget preferences.</p>
      </div>

      {loading ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-slate-500 font-medium">Curating exploration options...</p>
        </div>
      ) : data ? (
        <div className="space-y-8">
          {/* Surprise Me Banner */}
          {data.surpriseOption && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-xs rounded-full uppercase">
                  {data.surpriseOption.surpriseTag}
                </span>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-2">{data.surpriseOption.name}</h2>
                <p className="text-xs text-slate-500 mt-1">{data.surpriseOption.whySurprise}</p>
              </div>
              <a href="/surprise-me" className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow transition-colors">
                Try Surprise Mode
              </a>
            </div>
          )}

          {/* Discovery Items */}
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Novelty Discoveries Near You</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {data.noveltyDiscoveries.map((item, i) => (
                <div key={item.id || i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold text-emerald-600">{item.discoveryTag}</span>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mt-1">{item.name}</h4>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">{item.discoveryReason || `Explore authentic ${item.cuisine} taste profiles.`}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs font-extrabold">
                    <span>₹{item.price || 280}</span>
                    <button className="text-emerald-600 hover:underline">View Dish</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
