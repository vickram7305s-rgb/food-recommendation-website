import React, { useState, useEffect } from 'react';
import { Users, Heart, MessageSquare, Award, Trophy, Share2, Plus, Sparkles, CheckCircle2 } from 'lucide-react';

export default function SocialFeedPage() {
  const [posts, setPosts] = useState([]);
  const [challenges, setChallenges] = useState([]);
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);

  // New post modal
  const [showModal, setShowModal] = useState(false);
  const [dishName, setDishName] = useState('');
  const [caption, setCaption] = useState('');

  useEffect(() => {
    fetch('/api/social/posts')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setPosts(data.posts || []);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));

    fetch('/api/social/challenges')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setChallenges(data.challenges || []);
          setBadges(data.badges || []);
        }
      })
      .catch(err => console.error(err));
  }, []);

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!dishName || !caption) return;

    fetch('/api/social/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dish_name: dishName, caption })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setShowModal(false);
          setDishName('');
          setCaption('');
          fetch('/api/social/posts').then(r => r.json()).then(d => setPosts(d.posts || []));
        }
      });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900/80 border border-slate-800 rounded-3xl p-8 backdrop-blur-xl">
          <div>
            <div className="flex items-center gap-3 text-emerald-400 mb-2">
              <Users size={28} />
              <span className="text-sm font-semibold uppercase tracking-wider">Social Food Discovery</span>
            </div>
            <h1 className="text-4xl font-extrabold text-white">Food Feed & Challenges</h1>
            <p className="text-slate-400 text-sm mt-1">Discover what friends are eating, join cuisine challenges, and earn badges.</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-6 py-3 rounded-full flex items-center gap-2 transition-all shadow-lg"
          >
            <Plus size={20} /> Share Dish
          </button>
        </div>

        {/* BADGES & CHALLENGES BANNER */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* POSTS FEED */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Sparkles className="text-emerald-400" size={20} /> Community Feed
            </h3>

            {posts.map(post => (
              <div key={post.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <img src={post.user_avatar} alt={post.user_name} className="w-10 h-10 rounded-full border border-slate-700 bg-slate-800" />
                  <div>
                    <h4 className="font-bold text-white text-sm">{post.user_name}</h4>
                    <p className="text-xs text-slate-400">{post.restaurant_name || 'Food Explorer'}</p>
                  </div>
                </div>

                {post.image_url && (
                  <div className="h-64 w-full rounded-2xl overflow-hidden border border-slate-800">
                    <img src={post.image_url} alt={post.dish_name} className="w-full h-full object-cover" />
                  </div>
                )}

                <div>
                  <h5 className="font-bold text-emerald-400 text-base mb-1">{post.dish_name}</h5>
                  <p className="text-slate-300 text-sm">{post.caption}</p>
                </div>

                <div className="flex items-center gap-6 pt-2 border-t border-slate-800/80 text-xs text-slate-400">
                  <button className="flex items-center gap-1.5 hover:text-pink-400 transition-all">
                    <Heart size={16} /> {post.likes_count} Likes
                  </button>
                  <button className="flex items-center gap-1.5 hover:text-emerald-400 transition-all">
                    <MessageSquare size={16} /> {post.comments_count} Comments
                  </button>
                  <button className="flex items-center gap-1.5 hover:text-cyan-400 transition-all ml-auto">
                    <Share2 size={16} /> Share
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* CHALLENGES & BADGES SIDEBAR */}
          <div className="space-y-6">
            {/* ACTIVE CHALLENGE */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Trophy className="text-amber-400" size={20} /> 7-Day Cuisine Challenge
              </h3>
              {challenges.map(ch => (
                <div key={ch.id} className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-4 space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-white">{ch.title}</span>
                    <span className="text-amber-400 font-semibold">{ch.current_day}/{ch.total_days} Days</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                    <div className="bg-amber-400 h-full rounded-full" style={{ width: `${(ch.current_day / ch.total_days) * 100}%` }} />
                  </div>
                  <div className="text-xs text-slate-400 flex items-center gap-1">
                    <Award size={14} className="text-emerald-400" /> Reward: {ch.badge_reward}
                  </div>
                </div>
              ))}
            </div>

            {/* UNLOCKED BADGES */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Award className="text-emerald-400" size={20} /> My Badges
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {badges.map((b, idx) => (
                  <div key={idx} className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-3 text-center space-y-1">
                    <div className="text-2xl">{b.icon}</div>
                    <p className="text-xs font-bold text-slate-200">{b.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* SHARE POST MODAL */}
        {showModal && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-4">
              <h3 className="text-xl font-bold text-white">Share a Dish</h3>
              <form onSubmit={handleCreatePost} className="space-y-4 text-sm">
                <div>
                  <label className="block text-slate-400 mb-1">Dish Name *</label>
                  <input
                    type="text"
                    required
                    value={dishName}
                    onChange={e => setDishName(e.target.value)}
                    placeholder="e.g. Truffle Mushroom Pizza"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Caption / Review *</label>
                  <textarea
                    rows={3}
                    required
                    value={caption}
                    onChange={e => setCaption(e.target.value)}
                    placeholder="Tell your food friends about this dish..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-emerald-500 resize-none"
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-3 rounded-xl transition-all"
                  >
                    Post to Feed
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold px-4 py-3 rounded-xl transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
