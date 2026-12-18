import React, { useState, useEffect } from 'react';
import { Sparkles, Dice5, CheckCircle, RefreshCw, Utensils, MapPin, DollarSign, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ZeroDecisionPage() {
  const [pick, setPick] = useState(null);
  const [loading, setLoading] = useState(true);
  const [accepted, setAccepted] = useState(false);
  const navigate = useNavigate();

  const fetchPick = () => {
    setLoading(true);
    setAccepted(false);
    fetch('/api/zero-decision/pick')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setPick(data.pick);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchPick();
  }, []);

  const handleAction = (actionTaken) => {
    fetch('/api/zero-decision/action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        recommended_food_id: pick?.food_id || 'food_1',
        action_taken: actionTaken
      })
    }).catch(err => console.error(err));

    if (actionTaken === 'Accepted') {
      setAccepted(true);
    } else {
      fetchPick();
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 flex flex-col items-center justify-center">
      <div className="max-w-xl w-full space-y-8">
        
        {/* HEADER */}
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Dice5 size={16} /> Zero-Decision Engine
          </span>
          <h1 className="text-4xl font-extrabold text-white tracking-tight">You Decide For Me</h1>
          <p className="text-slate-400 text-base">
            Overwhelmed by choices? Let AI analyze your location, time of day, and food preferences to select the perfect single meal for you.
          </p>
        </div>

        {/* CARD CONTAINER */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center gap-3 text-emerald-400">
              <RefreshCw className="animate-spin" size={32} />
              <span className="font-semibold text-lg">AI is evaluating your optimal dish...</span>
            </div>
          ) : accepted ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle size={56} className="text-emerald-400 mx-auto animate-bounce" />
              <h2 className="text-2xl font-bold text-white">Order Picked & Ready!</h2>
              <p className="text-slate-300">
                Great choice! Proceed to restaurant menu or table booking for <span className="text-emerald-400 font-semibold">{pick?.dish_name}</span>.
              </p>
              <div className="pt-4 flex justify-center gap-4">
                <button
                  onClick={() => navigate('/restaurants')}
                  className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-6 py-3 rounded-full flex items-center gap-2 transition-all shadow-lg"
                >
                  View Restaurant <ArrowRight size={18} />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="relative h-64 w-full rounded-2xl overflow-hidden border border-slate-800">
                <img
                  src={pick?.image_url || 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600'}
                  alt={pick?.dish_name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div>
                    <span className="bg-emerald-500 text-slate-950 text-xs font-bold px-3 py-1 rounded-full uppercase">
                      🍜 Today's Pick
                    </span>
                    <h2 className="text-2xl font-extrabold text-white mt-1">{pick?.dish_name}</h2>
                  </div>
                  <span className="text-emerald-400 font-extrabold text-xl">₹{pick?.price}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-4 text-slate-300 text-sm">
                  <span className="flex items-center gap-1.5">
                    <Utensils size={16} className="text-emerald-400" /> {pick?.restaurant_name}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={16} className="text-slate-400" /> {pick?.distance_km} km away
                  </span>
                </div>

                <div className="bg-emerald-950/40 border border-emerald-500/20 rounded-2xl p-4 text-sm text-emerald-300 flex items-start gap-3">
                  <Sparkles size={20} className="shrink-0 mt-0.5" />
                  <p><span className="font-semibold text-white">Why AI Picked This:</span> {pick?.ai_reason}</p>
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                <button
                  onClick={() => handleAction('Accepted')}
                  className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-3.5 rounded-2xl text-sm transition-all shadow-lg flex items-center justify-center gap-1.5"
                >
                  <CheckCircle size={18} /> Accept
                </button>
                <button
                  onClick={() => handleAction('Changed')}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold py-3.5 rounded-2xl text-sm transition-all border border-slate-700 flex items-center justify-center gap-1.5"
                >
                  <RefreshCw size={18} /> Change
                </button>
                <button
                  onClick={() => handleAction('Surprise Me')}
                  className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 font-semibold py-3.5 rounded-2xl text-sm transition-all border border-amber-500/30 flex items-center justify-center gap-1.5"
                >
                  <Dice5 size={18} /> Surprise Me
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
