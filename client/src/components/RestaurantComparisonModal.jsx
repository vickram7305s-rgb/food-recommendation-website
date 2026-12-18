import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Star, MapPin, DollarSign, Utensils, CheckCircle } from 'lucide-react';

export default function RestaurantComparisonModal({ isOpen, onClose, restaurant1Id, restaurant2Id }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      fetch('/api/comparison/compare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          restaurant1Id: restaurant1Id || 'rest-1',
          restaurant2Id: restaurant2Id || 'rest-2'
        })
      })
        .then(r => r.json())
        .then(res => {
          if (res.success) setData(res);
        })
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [isOpen, restaurant1Id, restaurant2Id]);

  if (!isOpen) return null;

  const modalContent = (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-md p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-4xl rounded-3xl p-6 sm:p-8 shadow-2xl relative text-slate-800 dark:text-white space-y-6 max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="font-black text-xl">Side-by-Side Restaurant Comparison</h3>
              <p className="text-xs text-slate-400">AI Neutral Evaluation Matrix</p>
            </div>
            <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-full">
              <X className="w-5 h-5" />
            </button>
          </div>

          {loading || !data ? (
            <div className="py-12 text-center text-slate-400 text-sm">
              Analyzing restaurant attributes and menu items...
            </div>
          ) : (
            <div className="space-y-6">
              {/* Neutral Evaluation Summary */}
              <div className="p-4 bg-brand-500/10 border border-brand-500/20 rounded-2xl text-xs text-slate-700 dark:text-slate-300">
                <span className="font-bold text-brand-500 uppercase tracking-wider block mb-1">AI Neutral Summary</span>
                {data.comparison_evaluation.neutral_summary}
              </div>

              {/* Side by Side Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {[data.restaurant_1, data.restaurant_2].map((rest, idx) => (
                  <div key={rest.id || idx} className="p-5 bg-slate-50 dark:bg-slate-800/60 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
                    <img src={rest.image_url} alt={rest.name} className="w-full h-40 object-cover rounded-2xl" />
                    
                    <div>
                      <h4 className="font-black text-lg text-slate-900 dark:text-white">{rest.name}</h4>
                      <p className="text-xs text-slate-500">{rest.cuisine} • {rest.price_range}</p>
                    </div>

                    <div className="space-y-2 text-xs border-t border-slate-200 dark:border-slate-700 pt-3">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Rating</span>
                        <span className="font-bold text-emerald-500 flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-emerald-500" /> {rest.rating}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Distance</span>
                        <span className="font-bold">{rest.distance_km} km</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Opening Hours</span>
                        <span className="font-bold">{rest.opening_hours}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Dietary Type</span>
                        <span className="font-bold">{rest.dietary_type}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );

  return ReactDOM.createPortal(modalContent, document.body);
}
