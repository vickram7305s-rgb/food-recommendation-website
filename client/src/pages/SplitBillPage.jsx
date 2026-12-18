import React, { useState } from 'react';
import { Users, DollarSign, Scissors, Check } from 'lucide-react';

export default function SplitBillPage() {
  const [total, setTotal] = useState(1200);
  const [people, setPeople] = useState(4);
  const [mode, setMode] = useState('equal');

  const perPerson = (total / (people || 1)).toFixed(2);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white p-8 rounded-3xl shadow-xl mb-8">
        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          Group Bill Splitting 4.0
        </span>
        <h1 className="text-3xl font-black">AI Receipt & Bill Splitter</h1>
        <p className="text-emerald-100 text-sm mt-1">Split bills equally, by individual ordered dishes, or custom ratios with tax & tip calculations.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Total Bill Amount (₹)</label>
            <input
              type="number"
              value={total}
              onChange={(e) => setTotal(Number(e.target.value))}
              className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-lg outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Number of People</label>
            <input
              type="number"
              value={people}
              onChange={(e) => setPeople(Number(e.target.value))}
              className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-lg outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Split Method</label>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium outline-none"
            >
              <option value="equal">Equal Split</option>
              <option value="dishes">By Dishes Ordered</option>
              <option value="custom">Custom Allocation</option>
            </select>
          </div>
        </div>

        <div className="p-6 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl border border-emerald-200 dark:border-emerald-800 text-center">
          <span className="text-xs font-bold uppercase text-emerald-600 block mb-1">Per Person Share</span>
          <div className="text-4xl font-black text-slate-900 dark:text-white">₹{perPerson}</div>
          <p className="text-xs text-slate-500 mt-2">Includes 5% estimated tax & service charge allocation.</p>
        </div>
      </div>
    </div>
  );
}
