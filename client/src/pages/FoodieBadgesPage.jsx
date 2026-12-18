import React, { useState } from 'react';
import { Award, Trophy, Flame, Zap, CheckCircle2, Lock, Star, Sparkles, Gift } from 'lucide-react';

export default function FoodieBadgesPage() {
  const [userXP, setUserXP] = useState(850);
  const userLevel = Math.floor(userXP / 250) + 1;
  const nextLevelXP = userLevel * 250;
  const currentLevelXP = (userLevel - 1) * 250;
  const progressPercent = Math.min(100, Math.round(((userXP - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100));

  const badges = [
    { id: 1, title: '🌶️ Spice Overlord', desc: 'Ordered 5 Extra-Spicy meals', unlocked: true, date: 'Unlocked 2 days ago' },
    { id: 2, title: '🌙 Midnight Muncher', desc: 'Placed a late-night order past 11 PM', unlocked: true, date: 'Unlocked 5 days ago' },
    { id: 3, title: '🌱 Sustainability Champ', desc: 'Chose zero-plastic eco packaging', unlocked: true, date: 'Unlocked 1 week ago' },
    { id: 4, title: '👑 Michelin Explorer', desc: 'Visited 3 fine dining partners', unlocked: false, date: 'Requires 1 more visit' },
    { id: 5, title: '🍕 Pizza Aficionado', desc: 'Tried 4 distinct pizza styles', unlocked: true, date: 'Unlocked 3 weeks ago' },
    { id: 6, title: '🍹 Mixology Master', desc: 'Paired 3 meals with craft beverages', unlocked: false, date: 'Requires 2 more pairings' }
  ];

  const streakDays = [
    { day: 'Mon', active: true },
    { day: 'Tue', active: true },
    { day: 'Wed', active: true },
    { day: 'Thu', active: true },
    { day: 'Fri', active: true },
    { day: 'Sat', active: false },
    { day: 'Sun', active: false }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-amber-500 via-orange-600 to-rose-600 text-white shadow-2xl relative overflow-hidden space-y-3">
        <div className="absolute top-0 right-0 p-8 opacity-15 pointer-events-none">
          <Trophy className="w-56 h-56 text-white" />
        </div>
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-black uppercase tracking-wider">
          <Award className="w-4 h-4 animate-bounce" />
          <span>Gamified Foodie Rewards & Badges</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">Foodie Badges & Streak Rewards</h1>
        <p className="text-sm sm:text-base font-semibold text-zinc-100 max-w-2xl">
          Turn your food journey into an adventure! Earn XP, unlock exclusive foodie badges, maintain your dining streak, and claim reward vouchers.
        </p>
      </div>

      {/* User XP & Level Card */}
      <div className="glass-card p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl space-y-6">
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white font-black text-2xl flex items-center justify-center shadow-xl">
              Lvl {userLevel}
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-orange-600 dark:text-orange-400">
                Gourmet Connoisseur Tier
              </span>
              <h2 className="text-2xl font-black text-zinc-900 dark:text-white">
                {userXP} Foodie XP Earned
              </h2>
            </div>
          </div>

          <button
            onClick={() => setUserXP(userXP + 50)}
            className="px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider shadow-md transition flex items-center space-x-1.5"
          >
            <Zap className="w-4 h-4" />
            <span>Simulate +50 XP Gain</span>
          </button>
        </div>

        {/* XP Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-black text-zinc-600 dark:text-zinc-400">
            <span>Level {userLevel} ({currentLevelXP} XP)</span>
            <span>{progressPercent}% to Level {userLevel + 1} ({nextLevelXP} XP)</span>
          </div>
          <div className="w-full h-4 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden p-0.5">
            <div
              className="h-full bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 rounded-full transition-all duration-500 shadow-lg"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

      </div>

      {/* 5-Day Dining Streak Tracker */}
      <div className="glass-panel p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-black text-zinc-900 dark:text-white flex items-center space-x-2">
            <Flame className="w-6 h-6 text-orange-500 animate-bounce" />
            <span>5-Day Active Dining Streak</span>
          </h3>
          <span className="px-3 py-1 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 text-xs font-black">
            🔥 5 Days Streak
          </span>
        </div>

        <div className="grid grid-cols-7 gap-3">
          {streakDays.map((s, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl text-center space-y-2 border transition ${
                s.active
                  ? 'bg-gradient-to-b from-orange-500 to-rose-500 text-white border-orange-600 shadow-lg'
                  : 'bg-zinc-100 dark:bg-zinc-800/60 text-zinc-400 border-zinc-200 dark:border-zinc-700'
              }`}
            >
              <span className="text-[10px] font-black uppercase tracking-wider block">{s.day}</span>
              {s.active ? (
                <CheckCircle2 className="w-6 h-6 mx-auto text-white" />
              ) : (
                <Lock className="w-5 h-5 mx-auto text-zinc-400" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Badges Grid */}
      <div className="space-y-6">
        <h3 className="text-xl font-black text-zinc-900 dark:text-white flex items-center space-x-2">
          <Award className="w-6 h-6 text-amber-500" />
          <span>Achievement Badges Showcase ({badges.filter(b => b.unlocked).length}/{badges.length} Unlocked)</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`p-6 rounded-3xl border-2 transition-all space-y-3 glass-card ${
                b.unlocked
                  ? 'border-amber-500/50 bg-white dark:bg-zinc-900 shadow-xl'
                  : 'border-zinc-200 dark:border-zinc-800 opacity-60 bg-zinc-50 dark:bg-zinc-800/40'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="text-2xl font-black">{b.title.split(' ')[0]}</span>
                {b.unlocked ? (
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase">
                    Unlocked
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 rounded-full bg-zinc-500/10 text-zinc-400 text-[10px] font-black uppercase flex items-center space-x-1">
                    <Lock className="w-3 h-3" />
                    <span>Locked</span>
                  </span>
                )}
              </div>

              <h4 className="text-base font-black text-zinc-900 dark:text-white">{b.title.split(' ').slice(1).join(' ')}</h4>
              <p className="text-xs font-bold text-zinc-500">{b.desc}</p>
              <p className="text-[10px] font-extrabold text-orange-600 dark:text-orange-400 pt-1">{b.date}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
