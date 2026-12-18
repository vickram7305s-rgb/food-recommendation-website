import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle, RotateCw, DollarSign } from 'lucide-react';

export default function DiningModePage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/food-brain/dining-mode')
      .then(res => res.json())
      .then(json => {
        if (json.success) setData(json.data);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white p-8 rounded-3xl shadow-xl mb-8">
        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          Real-Time Dining Mode 4.0
        </span>
        <h1 className="text-3xl font-black">Live In-Restaurant Assistant</h1>
        <p className="text-purple-100 text-sm mt-1">Live order tracking, live tab bill balance, and instant reorder suggestions while at the table.</p>
      </div>

      {loading ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-slate-500 font-medium">Connecting to live dining session...</p>
        </div>
      ) : data ? (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
              <div>
                <span className="text-xs font-bold uppercase text-purple-600">Table Status</span>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">Active Table Session #T-04</h2>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-400 font-semibold block">Live Bill Tab</span>
                <span className="text-2xl font-black text-emerald-600">₹{data.liveBill}</span>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Quick Re-order Suggestions</h3>
              <div className="flex flex-wrap gap-3">
                {data.quickReorders.map((item, i) => (
                  <button key={i} className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-purple-50 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl border border-slate-200 dark:border-slate-700 transition-colors">
                    + Add {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
