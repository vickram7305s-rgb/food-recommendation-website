import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Heart, X, Star, Flame, Sparkles, MapPin, DollarSign, RefreshCw, CheckCircle2 } from 'lucide-react';

function SwipeCard({ card, onSwipe }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  const handleDragEnd = (event, info) => {
    if (info.offset.x > 100) {
      onSwipe('like', card);
    } else if (info.offset.x < -100) {
      onSwipe('skip', card);
    }
  };

  return (
    <motion.div
      style={{ x, rotate, opacity }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      className="absolute w-full h-[540px] bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl cursor-grab active:cursor-grabbing select-none flex flex-col justify-between"
    >
      <div className="relative h-72 w-full">
        <img
          src={card.image_url}
          alt={card.name}
          className="w-full h-full object-cover"
          draggable="false"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-black/30" />
        <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-700/60 flex items-center gap-1.5 text-xs text-emerald-400 font-semibold">
          <Sparkles size={14} /> {card.cuisine}
        </div>
        <div className="absolute top-4 right-4 bg-amber-500/90 text-slate-950 px-3 py-1 rounded-full font-bold text-xs flex items-center gap-1 shadow-lg">
          <Star size={14} fill="currentColor" /> {card.rating || 4.7}
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-2">
            <h2 className="text-2xl font-bold text-white tracking-tight">{card.name}</h2>
            <span className="text-emerald-400 font-semibold text-lg">{card.price_range || '$$'}</span>
          </div>

          <div className="flex items-center gap-3 text-slate-400 text-sm mb-3">
            <span className="flex items-center gap-1">
              <MapPin size={14} className="text-slate-500" /> {card.restaurant_name || 'Popular Restaurant'}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Flame size={14} className="text-amber-500" /> {card.spice_level || 'Medium'} Spice
            </span>
          </div>

          <p className="text-slate-300 text-sm line-clamp-2">{card.description}</p>
        </div>

        <div className="bg-emerald-950/40 border border-emerald-500/20 rounded-xl p-3 text-xs text-emerald-300 flex items-center gap-2">
          <Sparkles size={16} className="shrink-0" />
          <span>{card.ai_reason}</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function FoodSwipePage() {
  const [cards, setCards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [lastAction, setLastAction] = useState(null);

  useEffect(() => {
    fetch('/api/swipes/cards')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setCards(data.cards || []);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleSwipe = (action, card) => {
    setLastAction({ action, name: card.name });
    setCurrentIndex(prev => prev + 1);

    fetch('/api/swipes/action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ food_id: card.id, action })
    }).catch(err => console.error(err));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="flex items-center gap-3 text-emerald-400">
          <RefreshCw className="animate-spin" size={28} />
          <span className="font-semibold text-lg">Loading Smart Food Swipe Cards...</span>
        </div>
      </div>
    );
  }

  const activeCard = cards[currentIndex];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 flex flex-col items-center justify-center">
      <div className="max-w-md w-full space-y-6">
        
        {/* HEADER */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles size={14} /> AI Tinder-Style Discovery
          </span>
          <h1 className="text-3xl font-extrabold text-white">Smart Food Swipe</h1>
          <p className="text-slate-400 text-sm mt-1">Swipe right to Like, left to Skip, or click ⭐ to Save.</p>
        </div>

        {/* SWIPE CONTAINER */}
        <div className="relative h-[540px] w-full flex items-center justify-center">
          {activeCard ? (
            <SwipeCard key={activeCard.id} card={activeCard} onSwipe={handleSwipe} />
          ) : (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center space-y-4 w-full">
              <CheckCircle2 size={48} className="text-emerald-400 mx-auto" />
              <h3 className="text-xl font-bold text-white">All Swiped Out!</h3>
              <p className="text-slate-400 text-sm">
                AI has learned your latest preferences. Refresh for new curated recommendations.
              </p>
              <button
                onClick={() => setCurrentIndex(0)}
                className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-6 py-2.5 rounded-full text-sm transition-all"
              >
                Start Over
              </button>
            </div>
          )}
        </div>

        {/* ACTION BUTTONS */}
        {activeCard && (
          <div className="flex items-center justify-center gap-6 pt-2">
            <button
              onClick={() => handleSwipe('skip', activeCard)}
              className="w-14 h-14 rounded-full bg-slate-900 border border-rose-500/30 text-rose-500 flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all hover:bg-rose-500/10"
              title="Skip"
            >
              <X size={26} />
            </button>

            <button
              onClick={() => handleSwipe('save', activeCard)}
              className="w-12 h-12 rounded-full bg-slate-900 border border-amber-500/30 text-amber-400 flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all hover:bg-amber-500/10"
              title="Save to Favorites"
            >
              <Star size={22} />
            </button>

            <button
              onClick={() => handleSwipe('like', activeCard)}
              className="w-14 h-14 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shadow-xl shadow-emerald-500/20 hover:scale-110 active:scale-95 transition-all hover:bg-emerald-400"
              title="Like"
            >
              <Heart size={26} fill="currentColor" />
            </button>
          </div>
        )}

        {/* FEEDBACK TOAST */}
        {lastAction && (
          <div className="text-center text-xs text-slate-400 animate-fade-in">
            {lastAction.action === 'like' && <span className="text-emerald-400 font-semibold">Liked "{lastAction.name}" ❤️</span>}
            {lastAction.action === 'skip' && <span className="text-rose-400 font-semibold">Skipped "{lastAction.name}" ❌</span>}
            {lastAction.action === 'save' && <span className="text-amber-400 font-semibold">Saved "{lastAction.name}" ⭐</span>}
          </div>
        )}

      </div>
    </div>
  );
}
