import React, { useState } from 'react';
import { Trophy, Award, Sparkles, CheckCircle2, RefreshCw, Flame, Gift, Star, Zap } from 'lucide-react';

export default function LoyaltyRewardsPage() {
  const [userXp, setUserXp] = useState(850);
  const [level, setLevel] = useState('Level 5 Gourmet Explorer');
  const [spinning, setSpinning] = useState(false);
  const [spunCoupon, setSpunCoupon] = useState(null);

  const [quests, setQuests] = useState([
    { id: 1, title: 'High-Protein Explorer 🥗', desc: 'Log or order a high-protein meal today', reward: '+100 XP', completed: true },
    { id: 2, title: 'Zero Food Waste Hero ♻️', desc: 'Match pantry ingredients in Recipe Generator', reward: '+75 XP', completed: true },
    { id: 3, title: 'Group Bill Master 👥', desc: 'Create a group order room for dining friends', reward: '+150 XP', completed: false },
    { id: 4, title: 'AI Voice Order Champion 🎙️', desc: 'Place a food order using Voice Assistant', reward: '+120 XP', completed: false }
  ]);

  const badges = [
    { name: '🔥 Spicy Legend', desc: 'Tried 10+ extra spicy dishes', icon: '🌶️' },
    { name: '👑 Gourmet Master', desc: 'Completed 20 table reservations', icon: '👑' },
    { name: '🥗 Clean Eater', desc: 'Logged 5 high protein days', icon: '🥗' },
    { name: '⚡ Speed Foodie', desc: 'Used Zero-Decision 1-Click Pick', icon: '⚡' }
  ];

  const handleSpinWheel = () => {
    if (spinning) return;
    setSpinning(true);
    setSpunCoupon(null);

    setTimeout(() => {
      const coupons = [
        { code: 'SPIN20', text: '20% OFF Your Next Order 🎉' },
        { code: 'FREEDESSERT', text: 'Free Belgian Waffle Coupon 🧇' },
        { code: 'FREEDELIVERY', text: 'Free Delivery on Next 3 Orders 🛵' },
        { code: 'FLAT100', text: 'Flat ₹100 Off Discount Code 💸' }
      ];
      const win = coupons[Math.floor(Math.random() * coupons.length)];
      setSpunCoupon(win);
      setSpinning(false);
    }, 2000);
  };

  const toggleQuest = (id) => {
    setQuests(quests.map(q => {
      if (q.id === id && !q.completed) {
        setUserXp(userXp + 100);
        return { ...q, completed: true };
      }
      return q;
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
          <Trophy className="w-4 h-4" />
          <span>Foodie XP & Rewards Gamification</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-zinc-100">
          Gamified Foodie Quests & Rewards
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
          Complete daily foodie quests, level up your gourmet status, unlock exclusive badges, and spin the wheel for instant discount coupons!
        </p>
      </div>

      {/* Overview Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="glass-card p-6 rounded-3xl space-y-2 border border-amber-500/20 text-center">
          <span className="text-3xl">🏆</span>
          <p className="text-xs font-bold uppercase text-zinc-400">Total Foodie XP</p>
          <h3 className="text-3xl font-black text-amber-500 font-mono">{userXp} XP</h3>
        </div>

        <div className="glass-card p-6 rounded-3xl space-y-2 border border-brand-500/20 text-center">
          <span className="text-3xl">⭐</span>
          <p className="text-xs font-bold uppercase text-zinc-400">Current Rank</p>
          <h3 className="text-xl font-black text-brand-500">{level}</h3>
        </div>

        <div className="glass-card p-6 rounded-3xl space-y-2 border border-emerald-500/20 text-center">
          <span className="text-3xl">🔥</span>
          <p className="text-xs font-bold uppercase text-zinc-400">Login Streak</p>
          <h3 className="text-3xl font-black text-emerald-500 font-mono">5 Days</h3>
        </div>

      </div>

      {/* Lucky Reward Wheel & Quests */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Spin Wheel Section */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card p-8 rounded-3xl text-center space-y-6 border border-amber-500/30">
            <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100 flex items-center justify-center space-x-2">
              <Gift className="w-5 h-5 text-amber-500" />
              <span>Lucky Foodie Reward Wheel</span>
            </h3>

            {/* Interactive Wheel Circle */}
            <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
              <div
                className={`w-44 h-44 rounded-full border-8 border-amber-500 bg-gradient-to-tr from-amber-400 via-orange-500 to-rose-500 flex items-center justify-center shadow-2xl transition-all duration-1000 ${
                  spinning ? 'animate-spin' : ''
                }`}
              >
                <div className="w-20 h-20 rounded-full bg-white dark:bg-zinc-900 flex items-center justify-center font-black text-xl text-amber-500 shadow-inner">
                  SPIN!
                </div>
              </div>
            </div>

            <button
              onClick={handleSpinWheel}
              disabled={spinning}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/30"
            >
              {spinning ? 'Wheel Is Spinning...' : 'Spin Wheel For Coupons! 🎡'}
            </button>

            {spunCoupon && (
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-1 animate-fadeIn">
                <span className="text-[10px] font-black uppercase text-emerald-600 dark:text-emerald-400">Coupon Won!</span>
                <p className="font-bold text-sm text-zinc-900 dark:text-white">{spunCoupon.text}</p>
                <span className="inline-block px-3 py-1 rounded-lg bg-emerald-500 text-white font-mono font-bold text-xs tracking-widest mt-1">
                  {spunCoupon.code}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Quests & Badges */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Quests */}
          <div className="glass-panel p-6 rounded-3xl space-y-4">
            <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100 flex items-center space-x-2">
              <Zap className="w-5 h-5 text-amber-500" />
              <span>Daily Foodie Quests</span>
            </h3>

            <div className="space-y-3">
              {quests.map((q) => (
                <div key={q.id} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-700/60 flex items-center justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">{q.title}</h4>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">{q.desc}</p>
                  </div>
                  <button
                    onClick={() => toggleQuest(q.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      q.completed
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                        : 'bg-brand-500 text-white shadow-md'
                    }`}
                  >
                    {q.completed ? '✓ Completed' : q.reward}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Badges Unlocked */}
          <div className="glass-panel p-6 rounded-3xl space-y-4">
            <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100">Unlocked Badges ({badges.length})</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {badges.map((b, idx) => (
                <div key={idx} className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 text-center space-y-1 border border-zinc-200 dark:border-zinc-700/60">
                  <span className="text-3xl">{b.icon}</span>
                  <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{b.name}</p>
                  <p className="text-[10px] text-zinc-400">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
