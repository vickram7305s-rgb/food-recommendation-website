import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import { X, Wallet, Sparkles, Award, ArrowUpRight, Copy, Check, ShieldCheck, Gift } from 'lucide-react';

export default function MoodWalletModal({ onClose, onApplyDiscount }) {
  const [balance] = useState(350); // ₹350 Mood Cash
  const [copiedCode, setCopiedCode] = useState(null);

  const transactions = [
    { id: 'tx_1', type: 'Credit', amount: 100, desc: 'Table Reservation Reward Bonus', date: '2026-09-15' },
    { id: 'tx_2', type: 'Credit', amount: 250, desc: 'Food Journal Daily Goal Cash-back', date: '2026-09-14' },
    { id: 'tx_3', type: 'Debit', amount: 50, desc: 'Discount applied on Biryani order', date: '2026-09-10' },
  ];

  const coupons = [
    { code: 'MOOD50', discount: '₹50 OFF', desc: 'Valid on table reservations over ₹200' },
    { code: 'GOURMET100', discount: '₹100 OFF', desc: 'Valid on pre-ordered meals' },
  ];

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const modalContent = (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg glass-card rounded-3xl overflow-hidden shadow-2xl border border-white/20 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex flex-col">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white flex justify-between items-center shadow-md">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-2xl bg-white/20 backdrop-blur-md">
              <Wallet className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/20">
                  Mood Rewards Pass
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-300 text-zinc-950 flex items-center space-x-1">
                  <Award className="w-3 h-3 inline" />
                  <span>Gold Member</span>
                </span>
              </div>
              <h3 className="text-xl font-black mt-0.5">Mood Cash Wallet</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 overflow-y-auto max-h-[75vh]">
          
          {/* Balance Card */}
          <div className="p-6 rounded-3xl bg-zinc-950 text-white shadow-xl relative overflow-hidden border border-zinc-800 flex justify-between items-center">
            <div className="space-y-1 relative z-10">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Available Wallet Balance</span>
              <div className="text-3xl font-black font-mono text-amber-400">
                ₹{balance}.00
              </div>
              <p className="text-[11px] text-zinc-400">Earn 5% cash-back on every table booking!</p>
            </div>
            {onApplyDiscount && (
              <button
                onClick={() => {
                  onApplyDiscount(balance);
                  onClose();
                }}
                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-zinc-950 font-black text-xs shadow-lg shadow-amber-500/20"
              >
                Use ₹{balance} Now
              </button>
            )}
          </div>

          {/* Exclusive Coupons */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-zinc-500 dark:text-zinc-400 flex items-center space-x-1.5">
              <Gift className="w-4 h-4 text-orange-500" />
              <span>Available Discount Vouchers</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {coupons.map((c) => (
                <div key={c.code} className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex justify-between items-center">
                  <div>
                    <span className="text-xs font-black text-amber-600 dark:text-amber-400 block">{c.discount}</span>
                    <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-semibold">{c.desc}</span>
                  </div>
                  <button
                    onClick={() => handleCopy(c.code)}
                    className="px-2.5 py-1.5 rounded-lg bg-amber-500 text-white font-mono text-xs font-bold flex items-center space-x-1"
                  >
                    {copiedCode === c.code ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{c.code}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Transactions Log */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-zinc-500 dark:text-zinc-400">Wallet Activity</h4>
            <div className="space-y-2">
              {transactions.map((t) => (
                <div key={t.id} className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-zinc-900 dark:text-white block">{t.desc}</span>
                    <span className="text-[10px] text-zinc-500">{t.date}</span>
                  </div>
                  <span className={`font-mono font-black ${t.type === 'Credit' ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {t.type === 'Credit' ? '+' : '-'}₹{t.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );

  return ReactDOM.createPortal(modalContent, document.body);
}
