import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import { X, DollarSign, Users, CheckCircle2, QrCode, CreditCard, Share2, Sparkles } from 'lucide-react';

export default function GroupSplitBillModal({ group, onClose, onSplitComplete }) {
  const [splitMode, setSplitMode] = useState('equal'); // 'equal' | 'custom'
  const [totalBill, setTotalBill] = useState(group?.total_amount || 1200);
  const [customAmounts, setCustomAmounts] = useState(
    (group?.members || []).reduce((acc, m) => ({ ...acc, [m.id]: m.shareAmount || 0 }), {})
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const members = group?.members || [];
  const perPersonEqual = members.length > 0 ? (totalBill / members.length) : 0;

  const handleCustomChange = (memberId, val) => {
    setCustomAmounts(prev => ({
      ...prev,
      [memberId]: parseFloat(val) || 0
    }));
  };

  const handleCalculateSplit = async () => {
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch(`/api/dining-groups/${group.group_code}/split`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          splitMode,
          totalBillAmount: totalBill,
          customSplits: customAmounts
        })
      });

      const data = await res.json();
      if (data.success) {
        if (onSplitComplete) onSplitComplete(data);
      } else {
        setError(data.message || 'Failed to compute split bill.');
      }
    } catch (err) {
      console.error('Error computing split:', err);
      setError('Network error while processing split bill.');
    } finally {
      setSubmitting(false);
    }
  };

  const modalContent = (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl glass-card rounded-3xl overflow-hidden shadow-2xl border border-white/20 dark:border-zinc-800 flex flex-col bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-orange-600 via-amber-500 to-rose-500 text-white flex justify-between items-center shadow-md">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-2xl bg-white/20 text-white shadow font-black">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black tracking-tight">Group Dining Split Bill 🧾</h2>
              <p className="text-xs opacity-90">{group.title} • Code: {group.group_code}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {error && (
            <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-600 text-xs font-semibold">
              ⚠️ {error}
            </div>
          )}

          {/* Total Bill Input */}
          <div>
            <label className="block text-xs font-black uppercase text-zinc-500 dark:text-zinc-400 mb-1">
              Total Restaurant & Table Bill Amount (₹)
            </label>
            <input
              type="number"
              min="1"
              value={totalBill}
              onChange={(e) => setTotalBill(parseFloat(e.target.value) || 0)}
              className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-lg font-black text-emerald-600 dark:text-emerald-400"
            />
          </div>

          {/* Split Mode Selector */}
          <div>
            <label className="block text-xs font-black uppercase text-zinc-500 dark:text-zinc-400 mb-2">
              Select Bill Division Mode
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setSplitMode('equal')}
                className={`p-4 rounded-2xl border text-left transition-all ${
                  splitMode === 'equal'
                    ? 'bg-amber-500 text-white border-amber-600 shadow-md'
                    : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700'
                }`}
              >
                <h4 className="text-sm font-black">Equal Division</h4>
                <p className="text-xs opacity-90 mt-0.5">Divide total bill equally among {members.length} members (₹{perPersonEqual.toFixed(2)} / person)</p>
              </button>

              <button
                onClick={() => setSplitMode('custom')}
                className={`p-4 rounded-2xl border text-left transition-all ${
                  splitMode === 'custom'
                    ? 'bg-amber-500 text-white border-amber-600 shadow-md'
                    : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700'
                }`}
              >
                <h4 className="text-sm font-black">Custom Per Seat</h4>
                <p className="text-xs opacity-90 mt-0.5">Specify individual meal shares per group member</p>
              </button>
            </div>
          </div>

          {/* Member Shares Breakdown */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-zinc-500 dark:text-zinc-400">
              Per-Member Share Receipts ({members.length} Guests)
            </h4>
            <div className="space-y-2">
              {members.map((m) => {
                const share = splitMode === 'equal' ? perPersonEqual : (customAmounts[m.id] || 0);

                return (
                  <div key={m.id} className="p-3.5 rounded-2xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-between">
                    <div>
                      <span className="text-sm font-black text-zinc-900 dark:text-white">{m.name}</span>
                      {m.isCreator && (
                        <span className="ml-2 px-2 py-0.5 rounded-full bg-orange-500 text-white text-[10px] font-extrabold uppercase">
                          Host
                        </span>
                      )}
                    </div>

                    {splitMode === 'equal' ? (
                      <span className="text-base font-black text-emerald-600 dark:text-emerald-400 font-mono">
                        ₹{share.toFixed(2)}
                      </span>
                    ) : (
                      <div className="flex items-center space-x-1">
                        <span className="text-xs font-bold">₹</span>
                        <input
                          type="number"
                          value={customAmounts[m.id] || ''}
                          onChange={(e) => handleCustomChange(m.id, e.target.value)}
                          placeholder="0"
                          className="w-24 px-3 py-1.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm font-bold text-emerald-600"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 flex justify-between items-center border-t border-zinc-200 dark:border-zinc-800">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold text-sm"
            >
              Cancel
            </button>
            <button
              disabled={submitting}
              onClick={handleCalculateSplit}
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 text-white font-black text-sm shadow-xl hover:opacity-95 transition"
            >
              {submitting ? 'Computing Splits...' : 'Generate Split UPI Payment Links'}
            </button>
          </div>

        </div>
      </div>
    </div>
  );

  return ReactDOM.createPortal(modalContent, document.body);
}
