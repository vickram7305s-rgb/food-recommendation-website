import React, { useState, useEffect } from 'react';
import { Zap, Clock, MapPin, ArrowRight, ShieldAlert, CheckCircle, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function EmergencyFoodPage() {
  const [results, setResults] = useState([]);
  const [headline, setHeadline] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/api/emergency/fast-food')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setResults(data.results || []);
          setHeadline(data.headline || '');
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* HEADER */}
        <div className="bg-gradient-to-r from-rose-950/60 via-red-900/30 to-slate-900 border border-rose-500/30 rounded-3xl p-8 backdrop-blur-xl relative overflow-hidden">
          <div className="flex items-center gap-3 text-rose-400 mb-2">
            <Zap size={32} className="animate-bounce" />
            <span className="text-sm font-semibold uppercase tracking-wider">Fastest Delivery Protocol</span>
          </div>
          <h1 className="text-4xl font-extrabold text-white">I'm Extremely Hungry!</h1>
          <p className="text-rose-200 mt-2 text-base">
            Priority algorithm searching only open nearby restaurants with the shortest prep and travel times.
          </p>
        </div>

        {/* FAST RESULTS */}
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-3 text-rose-400">
            <RefreshCw className="animate-spin" size={32} />
            <span className="font-semibold text-lg">Locating closest open food spots...</span>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {results.map((item, idx) => (
                <div key={item.id || idx} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 hover:border-rose-500/40 transition-all flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <span className="bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                        <Clock size={14} /> Ready in ~{item.est_delivery_mins} mins
                      </span>
                      <span className="text-emerald-400 font-extrabold">₹{item.price_range === '$$$' ? 380 : 220}</span>
                    </div>

                    <div className="h-40 w-full rounded-2xl overflow-hidden border border-slate-800">
                      <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white">{item.name}</h3>
                      <p className="text-xs text-slate-400 mt-0.5">{item.restaurant_name} • {item.distance_km} km away</p>
                    </div>

                    <p className="text-slate-300 text-xs bg-slate-950 p-3 rounded-xl border border-slate-800">
                      {item.reason}
                    </p>
                  </div>

                  <button
                    onClick={() => navigate(`/restaurants/${item.restaurant_id || 'rest_1'}`)}
                    className="w-full mt-4 bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg"
                  >
                    Quick Order <ArrowRight size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
