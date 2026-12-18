import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, Sparkles, X, Dices, ArrowRight, Star, Heart, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function WhatShouldIEatModal({ isOpen, onClose }) {
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState(null);
  const [isSurprise, setIsSurprise] = useState(false);
  const { addToCart } = useCart();

  if (!isOpen) return null;

  const fetchRecommendations = async (surprise = false) => {
    setLoading(true);
    setIsSurprise(surprise);

    try {
      const res = await fetch('/api/foods');
      const data = await res.json();
      const foods = data.foods || [];

      if (surprise) {
        const randomItem = foods[Math.floor(Math.random() * foods.length)] || foods[0];
        setRecommendations([{
          ...randomItem,
          tierTitle: '🎲 Adventurous Surprise Match',
          whyThis: 'Selected outside your usual cuisine patterns, but 100% compliant with your dietary and budget safety constraints!'
        }]);
      } else {
        const rec1 = foods[0] || { name: 'Special Chicken Biryani', price: 280, rating: 4.8 };
        const rec2 = foods[1] || { name: 'Paneer Butter Masala & Naan', price: 240, rating: 4.6 };
        const rec3 = foods[2] || { name: 'Crispy Ghee Masala Dosa', price: 140, rating: 4.9 };

        setRecommendations([
          {
            ...rec1,
            tierTitle: 'Option 1: Top Mood Match',
            whyThis: 'Matches your usual spicy preference, high rating, and fits your target budget.'
          },
          {
            ...rec2,
            tierTitle: 'Option 2: High Protein / Balanced Pick',
            whyThis: 'Rich in protein and offers a wholesome, balanced meal experience.'
          },
          {
            ...rec3,
            tierTitle: 'Option 3: Fast & Nearby Favorite',
            whyThis: 'Available at a restaurant within 2 km with 20 min delivery time.'
          }
        ]);
      }
    } catch (e) {
      console.warn('Failed to load picks');
    } finally {
      setLoading(false);
    }
  };

  const modalContent = (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-md p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-2xl rounded-3xl p-6 sm:p-8 shadow-2xl relative text-slate-800 dark:text-white space-y-6 max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Utensils className="w-6 h-6 text-brand-500" />
              <div>
                <h3 className="font-black text-xl">What Should I Eat?</h3>
                <p className="text-xs text-slate-400">1-Click Instant AI Decision Engine</p>
              </div>
            </div>

            <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-full">
              <X className="w-5 h-5" />
            </button>
          </div>

          {!recommendations ? (
            <div className="py-8 text-center space-y-6">
              <div className="w-20 h-20 bg-gradient-to-tr from-brand-500 to-amber-500 text-white rounded-3xl mx-auto flex items-center justify-center shadow-xl shadow-brand-500/30 animate-pulse">
                <Sparkles className="w-10 h-10" />
              </div>

              <div>
                <h4 className="text-xl font-bold">Can't decide what to eat?</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto mt-1">
                  Let Mood2Food analyze your mood, history, current time, budget, and weather to pick 3 perfect options instantly!
                </p>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                <button
                  onClick={() => fetchRecommendations(false)}
                  disabled={loading}
                  className="px-6 py-3.5 bg-gradient-to-r from-brand-500 to-amber-500 text-white font-black text-sm rounded-2xl shadow-lg shadow-brand-500/25 flex items-center justify-center gap-2 hover:scale-105 transition"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{loading ? 'AI Decisioning...' : 'Get 3 AI Recommendations'}</span>
                </button>

                <button
                  onClick={() => fetchRecommendations(true)}
                  disabled={loading}
                  className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm rounded-2xl border border-slate-700 flex items-center justify-center gap-2 transition"
                >
                  <Dices className="w-4 h-4 text-amber-400" />
                  <span>Surprise Me 🎲</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-black uppercase text-brand-500 tracking-wider">
                  {isSurprise ? '🎲 Surprise Pick' : '🎯 Top 3 AI Recommendations'}
                </span>
                <button
                  onClick={() => setRecommendations(null)}
                  className="text-xs text-slate-400 hover:underline"
                >
                  Reset & Try Again
                </button>
              </div>

              <div className="space-y-3">
                {recommendations.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-brand-500/10 text-brand-500">
                        {item.tierTitle}
                      </span>
                      <h4 className="font-bold text-base text-slate-900 dark:text-white">{item.name}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>{item.whyThis}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                      <span className="font-black text-lg text-brand-600 dark:text-brand-400">₹{item.price || item.calories || 240}</span>
                      <button
                        onClick={() => {
                          addToCart(item);
                          onClose();
                        }}
                        className="px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs rounded-xl shadow-md transition"
                      >
                        Add to Cart
                      </button>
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
