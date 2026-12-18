import React, { useState, useEffect } from 'react';
import { Users, Plus, Share2, CheckCircle2, Vote, DollarSign, Utensils, Sparkles, Copy, QrCode, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import GroupSplitBillModal from '../components/GroupSplitBillModal';

export default function GroupDiningPage() {
  const { user } = useAuth();

  // Create Group State
  const [createTitle, setCreateTitle] = useState('');
  const [hostName, setHostName] = useState(user?.name || '');
  const [creating, setCreating] = useState(false);

  // Join Group State
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [guestName, setGuestName] = useState(user?.name || '');
  const [joining, setJoining] = useState(false);

  // Active Group Session State
  const [activeGroup, setActiveGroup] = useState(null);
  const [menuFoods, setMenuFoods] = useState([]);
  const [showSplitModal, setShowSplitModal] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch('/api/foods')
      .then(res => res.json())
      .then(data => {
        if (data.success && Array.isArray(data.data)) {
          setMenuFoods(data.data.slice(0, 8));
        }
      })
      .catch(err => console.error(err));
  }, []);

  const handleCreateGroup = async (e) => {
    e.preventDefault();
    if (!createTitle || !hostName) return;

    setCreating(true);
    setError(null);

    try {
      const res = await fetch('/api/dining-groups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: createTitle,
          creatorName: hostName,
          creatorId: user?.id || null,
          totalAmount: 1200
        })
      });

      const data = await res.json();
      if (data.success) {
        setActiveGroup(data.data);
      } else {
        setError(data.message || 'Failed to create group');
      }
    } catch (err) {
      console.error(err);
      setError('Network error creating group dining session.');
    } finally {
      setCreating(false);
    }
  };

  const handleJoinGroup = async (e) => {
    e.preventDefault();
    if (!joinCodeInput || !guestName) return;

    setJoining(true);
    setError(null);

    try {
      const res = await fetch(`/api/dining-groups/${joinCodeInput.trim()}/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userName: guestName,
          userId: user?.id || null
        })
      });

      const data = await res.json();
      if (data.success) {
        // Fetch updated group data
        fetchGroupDetails(joinCodeInput.trim());
      } else {
        setError(data.message || 'Failed to join group room.');
      }
    } catch (err) {
      console.error(err);
      setError('Network error joining group room.');
    } finally {
      setJoining(false);
    }
  };

  const fetchGroupDetails = (code) => {
    fetch(`/api/dining-groups/${code}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setActiveGroup(data.data);
        }
      })
      .catch(err => console.error(err));
  };

  const handleVoteDish = async (food) => {
    if (!activeGroup) return;

    const currentUserName = hostName || guestName || user?.name || 'Guest';

    try {
      const res = await fetch(`/api/dining-groups/${activeGroup.group_code}/vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          foodId: food.id,
          foodName: food.name,
          userId: user?.id || null,
          userName: currentUserName
        })
      });

      const data = await res.json();
      if (data.success) {
        fetchGroupDetails(activeGroup.group_code);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const copyCode = () => {
    if (activeGroup) {
      navigator.clipboard.writeText(activeGroup.group_code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fadeIn">
      
      {/* Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-orange-600 via-amber-500 to-rose-500 text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full bg-white/20">
            Multi-Guest Group Dining & Split Bill ("Dining Tribe")
          </span>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight mt-2">
            Group Table Reservations & Live Bill Split 👥
          </h1>
          <p className="text-xs font-semibold opacity-90 mt-1">
            Create a group room, invite friends, vote on pre-order dishes together, and split restaurant bills effortlessly!
          </p>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-600 text-xs font-bold">
          ⚠️ {error}
        </div>
      )}

      {/* If No Active Group Session: Show Create or Join Forms */}
      {!activeGroup ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Create Group Card */}
          <div className="glass-card p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl space-y-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-2xl bg-orange-500 text-white shadow-lg">
                <Plus className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-black text-zinc-900 dark:text-white">Start New Group Room</h3>
                <p className="text-xs text-zinc-500">Become the host and invite your friends</p>
              </div>
            </div>

            <form onSubmit={handleCreateGroup} className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold uppercase text-zinc-500 mb-1">Group Session Title</label>
                <input
                  type="text"
                  required
                  value={createTitle}
                  onChange={(e) => setCreateTitle(e.target.value)}
                  placeholder="e.g. Friday Night Foodie Tribe"
                  className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-zinc-500 mb-1">Your Host Name</label>
                <input
                  type="text"
                  required
                  value={hostName}
                  onChange={(e) => setHostName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm font-bold"
                />
              </div>

              <button
                type="submit"
                disabled={creating}
                className="w-full py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-sm shadow-lg shadow-orange-500/30 transition flex items-center justify-center space-x-2"
              >
                <span>{creating ? 'Creating Room...' : 'Create Dining Room & Get Share Code'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Join Group Card */}
          <div className="glass-card p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl space-y-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-2xl bg-amber-500 text-white shadow-lg">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-black text-zinc-900 dark:text-white">Join Friend's Room</h3>
                <p className="text-xs text-zinc-500">Enter group room code to join live dining room</p>
              </div>
            </div>

            <form onSubmit={handleJoinGroup} className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold uppercase text-zinc-500 mb-1">Group Code</label>
                <input
                  type="text"
                  required
                  value={joinCodeInput}
                  onChange={(e) => setJoinCodeInput(e.target.value.toUpperCase())}
                  placeholder="e.g. TRIBE789"
                  className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-base font-mono font-black tracking-wider uppercase text-amber-600"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-zinc-500 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Sarah Smith"
                  className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm font-bold"
                />
              </div>

              <button
                type="submit"
                disabled={joining}
                className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black text-sm shadow-lg shadow-amber-500/30 transition flex items-center justify-center space-x-2"
              >
                <span>{joining ? 'Joining Room...' : 'Join Group Dining Room'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>
      ) : (
        /* Active Group Session View */
        <div className="space-y-8 animate-fadeIn">
          
          {/* Room Info Bar */}
          <div className="p-6 rounded-3xl glass-card border border-amber-500/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-lg bg-zinc-900 text-white">
            <div>
              <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-mono font-black text-xs uppercase tracking-wider">
                Active Dining Room
              </span>
              <h2 className="text-2xl font-black mt-1">{activeGroup.title}</h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                {activeGroup.members?.length || 1} Members Joined • Total Estimated Bill: ₹{activeGroup.total_amount || 1200}
              </p>
            </div>

            <div className="flex items-center space-x-3">
              <div className="px-4 py-2.5 rounded-2xl bg-zinc-800 border border-zinc-700 flex items-center space-x-3 font-mono font-black text-lg text-amber-400">
                <span>{activeGroup.group_code}</span>
                <button onClick={copyCode} className="p-1 text-zinc-400 hover:text-white" title="Copy Room Code">
                  {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <button
                onClick={() => setShowSplitModal(true)}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:opacity-95 text-white font-black text-sm shadow-xl flex items-center space-x-2"
              >
                <DollarSign className="w-4 h-4" />
                <span>Split Bill Now</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left 2 Cols: Group Dish Voting Leaderboard */}
            <div className="lg:col-span-2 space-y-6">
              <div className="glass-panel p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 space-y-4 shadow-md">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-black text-lg text-zinc-900 dark:text-white">Group Dish Voting Leaderboard 🗳️</h3>
                    <p className="text-xs text-zinc-500">Vote on dishes you'd like to order for the table!</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold">
                    Live Upvotes
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {menuFoods.map((food) => {
                    const voteObj = activeGroup.votes ? activeGroup.votes[food.id] : null;
                    const voterList = voteObj ? voteObj.voters || [] : [];
                    const voteCount = voterList.length;
                    const currentUserVoted = voterList.some(v => v.name === (hostName || guestName || user?.name));

                    return (
                      <div key={food.id} className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-800/60 flex items-center justify-between shadow-sm">
                        <div className="flex items-center space-x-3">
                          <img src={food.image_url} alt={food.name} className="w-12 h-12 rounded-xl object-cover" />
                          <div>
                            <h4 className="text-xs font-bold text-zinc-900 dark:text-white line-clamp-1">{food.name}</h4>
                            <span className="text-xs font-black text-orange-600 dark:text-orange-400">
                              ₹{food.price_range === '$$$' ? 350 : 250}
                            </span>
                            {voteCount > 0 && (
                              <div className="text-[10px] text-zinc-400 mt-0.5">
                                Voted by: {voterList.map(v => v.name).join(', ')}
                              </div>
                            )}
                          </div>
                        </div>

                        <button
                          onClick={() => handleVoteDish(food)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all flex items-center space-x-1 border ${
                            currentUserVoted
                              ? 'bg-emerald-500 text-white border-emerald-600 shadow-md'
                              : 'bg-zinc-100 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200 border-zinc-200 dark:border-zinc-600'
                          }`}
                        >
                          <Vote className="w-3.5 h-3.5" />
                          <span>{voteCount}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Col: Group Members & Bill Receipt Status */}
            <div className="space-y-6">
              <div className="glass-panel p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 space-y-4 shadow-md">
                <h3 className="font-black text-lg text-zinc-900 dark:text-white">Group Roster ({activeGroup.members?.length || 0})</h3>
                <div className="space-y-2">
                  {activeGroup.members?.map((m) => (
                    <div key={m.id} className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex justify-between items-center text-xs font-bold">
                      <div className="flex items-center space-x-2">
                        <div className="w-7 h-7 rounded-full bg-orange-500 text-white font-black text-xs flex items-center justify-center">
                          {m.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-zinc-900 dark:text-white">{m.name}</span>
                        {m.isCreator && (
                          <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-600 dark:text-amber-400 text-[10px]">
                            Host
                          </span>
                        )}
                      </div>

                      {m.shareAmount > 0 && (
                        <span className="font-mono text-emerald-600 dark:text-emerald-400">
                          Share: ₹{m.shareAmount}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Bill Split Receipts List */}
              {Array.isArray(activeGroup.bill_splits) && activeGroup.bill_splits.length > 0 && (
                <div className="glass-panel p-6 rounded-3xl border border-emerald-500/30 bg-emerald-950/20 text-white space-y-3 shadow-md">
                  <h4 className="text-xs font-black uppercase text-emerald-400 tracking-wider">Per-Seat Bill Receipts</h4>
                  <div className="space-y-2">
                    {activeGroup.bill_splits.map((s, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 flex justify-between items-center text-xs font-bold">
                        <div>
                          <span>{s.memberName}</span>
                          <span className="block text-[10px] text-emerald-400 font-mono">₹{s.shareAmount} Share</span>
                        </div>
                        <a
                          href={s.upiPaymentUri}
                          className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-black flex items-center space-x-1"
                        >
                          <QrCode className="w-3.5 h-3.5" />
                          <span>Pay UPI</span>
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Split Bill Modal */}
          {showSplitModal && (
            <GroupSplitBillModal
              group={activeGroup}
              onClose={() => setShowSplitModal(false)}
              onSplitComplete={(updatedData) => {
                setShowSplitModal(false);
                fetchGroupDetails(activeGroup.group_code);
              }}
            />
          )}

        </div>
      )}

    </div>
  );
}
