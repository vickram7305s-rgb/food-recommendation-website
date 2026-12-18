import React, { useState, useEffect } from 'react';
import { ShoppingCart, CheckSquare, Square, DollarSign, Zap } from 'lucide-react';

export default function SmartGroceryPage() {
  const [groceryData, setGroceryData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [checkedItems, setCheckedItems] = useState({});

  useEffect(() => {
    fetch('/api/food-brain/smart-grocery', { method: 'POST' })
      .then(res => res.json())
      .then(json => {
        if (json.success) setGroceryData(json.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const toggleCheck = (item) => {
    setCheckedItems(prev => ({ ...prev, [item]: !prev[item] }));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-8 rounded-3xl shadow-xl mb-8">
        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          Smart Grocery Mode 4.0
        </span>
        <h1 className="text-3xl font-black">Categorized Grocery List</h1>
        <p className="text-emerald-100 text-sm mt-1">Aggregates meal plans into non-duplicate grocery items with cost optimization tips.</p>
      </div>

      {loading ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-slate-500 font-medium">Building smart categorized grocery list...</p>
        </div>
      ) : groceryData ? (
        <div className="space-y-6">
          <div className="bg-emerald-50 dark:bg-emerald-950/40 p-4 rounded-2xl border border-emerald-200 dark:border-emerald-800 text-xs text-slate-800 dark:text-slate-200 font-medium">
            💡 <strong>Cost Optimization Tip:</strong> {groceryData.optimizedBudgetTips} (Est. Total: ₹{groceryData.estimatedTotalCost})
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(groceryData.groceryList).map(([category, items]) => (
              <div key={category} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
                <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-600 mb-3 border-b border-slate-100 dark:border-slate-800 pb-2">{category}</h3>
                <div className="space-y-2">
                  {items.map((item, idx) => {
                    const isDone = checkedItems[item];
                    return (
                      <div key={idx} onClick={() => toggleCheck(item)} className="flex items-center gap-3 cursor-pointer text-xs font-semibold text-slate-800 dark:text-slate-200 p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800">
                        {isDone ? <CheckSquare className="text-emerald-600 text-base" /> : <Square className="text-slate-400 text-base" />}
                        <span className={isDone ? 'line-through text-slate-400' : ''}>{item}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
