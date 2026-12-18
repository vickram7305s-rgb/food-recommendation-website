import React, { useState } from 'react';
import { Users, Vote, Sparkles, CheckCircle2, Share2, Plus } from 'lucide-react';

export default function SocialDiningPage() {
  const [groupCode, setGroupCode] = useState('GRP9823');
  const [members, setMembers] = useState([
    { name: 'Alex (You)', preference: 'Vegetarian • Spicy', vote: 'Sri Annapoorna Comforts' },
    { name: 'Sam', preference: 'Non-Veg • Italian', vote: 'Trattoria Bella Italia' },
    { name: 'Priya', preference: 'Vegetarian • Chinese', vote: 'Sri Annapoorna Comforts' },
    { name: 'Rohan', preference: 'Any • Budget ₹300', vote: 'Sri Annapoorna Comforts' }
  ]);

  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberPref, setNewMemberPref] = useState('Vegetarian • Mild');

  const handleAddMember = (e) => {
    e.preventDefault();
    if (!newMemberName) return;
    setMembers(prev => [...prev, { name: newMemberName, preference: newMemberPref, vote: 'Sri Annapoorna Comforts' }]);
    setNewMemberName('');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fadeIn">
      
      {/* Header */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-orange-600 via-amber-500 to-rose-500 text-white shadow-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full bg-white/20">
            Group Dining Mode
          </span>
          <h1 className="text-3xl md:text-4xl font-black mt-2">Social Dining & Group Voting 🗳️</h1>
          <p className="text-xs font-semibold opacity-90 mt-1">
            Invite friends to your dining group, combine preferences, and find the restaurant with highest group compatibility.
          </p>
        </div>
        <div className="px-4 py-2.5 rounded-2xl bg-black/30 backdrop-blur-md font-mono text-sm font-black tracking-widest border border-white/20">
          CODE: {groupCode}
        </div>
      </div>

      {/* Members & Preferences List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Members Column */}
        <div className="md:col-span-2 space-y-4">
          <h3 className="text-xl font-black text-zinc-900 dark:text-white">Group Members ({members.length})</h3>
          
          <div className="space-y-3">
            {members.map((m, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 flex justify-between items-center text-xs font-bold">
                <div>
                  <h4 className="text-sm font-black text-zinc-900 dark:text-white">{m.name}</h4>
                  <p className="text-zinc-500 mt-0.5">Preferences: {m.preference}</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 font-black">
                  Voted: {m.vote}
                </span>
              </div>
            ))}
          </div>

          {/* Add Friend */}
          <form onSubmit={handleAddMember} className="p-4 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 flex gap-2">
            <input
              type="text"
              placeholder="Friend's Name"
              value={newMemberName}
              onChange={(e) => setNewMemberName(e.target.value)}
              className="flex-1 px-3 py-2 rounded-xl border text-xs font-bold bg-zinc-50 dark:bg-zinc-800"
            />
            <button type="submit" className="px-4 py-2 rounded-xl bg-orange-500 text-white font-bold text-xs">
              + Add Member
            </button>
          </form>
        </div>

        {/* Group Compatibility Summary */}
        <div className="glass-card p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 space-y-4 h-fit">
          <div className="flex items-center space-x-2 text-orange-600 dark:text-orange-400 font-black text-sm">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <span>AI Group Compatibility</span>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-1">
            <span className="text-xs font-black uppercase text-emerald-600">Top Match (94% Fit)</span>
            <h4 className="text-lg font-black text-zinc-900 dark:text-white">Sri Annapoorna Comforts</h4>
            <p className="text-[11px] text-zinc-500 font-medium">Satisfies 3/4 group vegetarian & budget constraints perfectly!</p>
          </div>

          <button
            onClick={() => alert(`Group Booking Code ${groupCode} initialized!`)}
            className="w-full py-3 rounded-2xl bg-orange-500 text-white font-black text-xs shadow-lg shadow-orange-500/30"
          >
            Book Table for Group
          </button>
        </div>

      </div>

    </div>
  );
}
