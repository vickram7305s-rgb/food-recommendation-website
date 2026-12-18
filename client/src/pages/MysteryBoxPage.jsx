import React, { useState, useEffect } from 'react';
import { Gift, Sparkles, ShoppingBag, RefreshCw, CheckCircle2, Ticket, Flame, Trophy, Star, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function MysteryBoxPage() {
  const { addToCart } = useCart();
  const [tier, setTier] = useState('gourmet'); // standard ($15) | gourmet ($30) | royal ($50)
  const [isUnboxing, setIsUnboxing] = useState(false);
  const [unboxed, setUnboxed] = useState(false);
  const [revealedItems, setRevealedItems] = useState([]);
  const [scratchRevealed, setScratchRevealed] = useState(false);
  const [discountCode, setDiscountCode] = useState('');

  const tiersConfig = {
    standard: { name: 'Starter Surprise Box', price: 15, itemsCount: 2, badge: '🟢 Essential', color: 'from-blue-600 to-indigo-600' },
    gourmet: { name: 'Gourmet Culinary Box', price: 30, itemsCount: 3, badge: '⭐ Most Popular', color: 'from-orange-500 to-rose-500' },
    royal: { name: 'Royal VIP Chef Feast', price: 50, itemsCount: 4, badge: '👑 VIP Deluxe', color: 'from-amber-500 to-purple-600' }
  };

  const handleUnbox = () => {
    setIsUnboxing(true);
    setUnboxed(false);
    setScratchRevealed(false);

    fetch('/api/foods')
      .then((res) => res.json())
      .then((data) => {
        setTimeout(() => {
          if (data.success && data.data.length > 0) {
            const count = tiersConfig[tier].itemsCount;
            const shuffled = [...data.data].sort(() => 0.5 - Math.random()).slice(0, count);
            setRevealedItems(shuffled);
          }
          const coupons = ['SURPRISE25', 'CHEFMYSTERY30', 'MOODFEAST20', 'GOLDENBOX35'];
          setDiscountCode(coupons[Math.floor(Math.random() * coupons.length)]);
          setIsUnboxing(false);
          setUnboxed(true);
        }, 1500);
      })
      .catch((err) => {
        console.error('Error unboxing:', err);
        setIsUnboxing(false);
      });
  };

  const handleAddAllToCart = () => {
    revealedItems.forEach((food) => {
      addToCart({
        id: food.id,
        name: food.name,
        price: food.price || 12.99,
        image_url: food.image_url,
        quantity: 1
      });
    });
    alert(`Added all ${revealedItems.length} items from your Mystery Box to your order cart!`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white shadow-2xl relative overflow-hidden space-y-3">
        <div className="absolute top-0 right-0 p-8 opacity-15 pointer-events-none">
          <Gift className="w-56 h-56 text-white" />
        </div>
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-black uppercase tracking-wider">
          <Sparkles className="w-4 h-4 animate-spin-slow" />
          <span>AI Chef Milo's Culinary Surprise</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">AI Chef Mystery Box</h1>
        <p className="text-sm sm:text-base font-semibold text-zinc-100 max-w-2xl">
          Let AI Chef Milo surprise your tastebuds! Select your budget tier, unbox mystery dishes tailored to your mood, and scratch to reveal exclusive discount coupons.
        </p>
      </div>

      {/* Tier Selector Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Object.entries(tiersConfig).map(([key, config]) => {
          const isSelected = tier === key;
          return (
            <div
              key={key}
              onClick={() => {
                setTier(key);
                setUnboxed(false);
              }}
              className={`p-6 rounded-3xl cursor-pointer transition-all duration-300 border-2 flex flex-col justify-between space-y-4 glass-card ${
                isSelected
                  ? 'border-orange-500 shadow-2xl scale-105 bg-white dark:bg-zinc-900'
                  : 'border-zinc-200 dark:border-zinc-800 opacity-80 hover:opacity-100 hover:border-orange-300'
              }`}
            >
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400">
                    {config.badge}
                  </span>
                  <span className="text-2xl font-black text-zinc-900 dark:text-white">${config.price}</span>
                </div>
                <h3 className="text-xl font-black text-zinc-900 dark:text-white">{config.name}</h3>
                <p className="text-xs font-bold text-zinc-500">Includes {config.itemsCount} curated surprise gourmet dishes + Scratch Discount Coupon.</p>
              </div>

              <button
                className={`w-full py-3 rounded-2xl font-black text-xs uppercase tracking-wider transition ${
                  isSelected
                    ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-lg'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                }`}
              >
                {isSelected ? 'Tier Selected' : 'Select Tier'}
              </button>
            </div>
          );
        })}
      </div>

      {/* Mystery Box Unboxing Stage */}
      <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl text-center space-y-8 bg-zinc-950 text-white relative overflow-hidden">
        
        {!unboxed && !isUnboxing && (
          <div className="space-y-6 max-w-md mx-auto py-6">
            <div className="w-32 h-32 mx-auto rounded-3xl bg-gradient-to-tr from-orange-500 via-pink-500 to-purple-600 p-1 flex items-center justify-center shadow-2xl animate-bounce">
              <div className="w-full h-full bg-zinc-900 rounded-[22px] flex items-center justify-center text-orange-400">
                <Gift className="w-16 h-16" />
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-black">{tiersConfig[tier].name}</h2>
              <p className="text-xs font-semibold text-zinc-400 mt-1">Ready for Chef Milo to reveal your mystery feast?</p>
            </div>

            <button
              onClick={handleUnbox}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 via-rose-500 to-purple-600 text-white font-black text-sm uppercase tracking-wider shadow-2xl hover:scale-105 transition-transform flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-5 h-5 animate-spin" />
              <span>Unbox ${tiersConfig[tier].price} Mystery Feast</span>
            </button>
          </div>
        )}

        {isUnboxing && (
          <div className="py-16 space-y-4 animate-pulse">
            <div className="w-24 h-24 mx-auto rounded-full border-4 border-orange-500 border-t-transparent animate-spin" />
            <h3 className="text-xl font-black">Chef Milo is curating your surprise box...</h3>
            <p className="text-xs text-zinc-400">Pairing flavor notes & secret sauces...</p>
          </div>
        )}

        {unboxed && revealedItems.length > 0 && (
          <div className="space-y-8 animate-scaleUp">
            
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-orange-400">
                🎉 Unboxed {tiersConfig[tier].name}!
              </span>
              <h2 className="text-3xl font-black mt-1">Your Mystery Feast Revealed</h2>
            </div>

            {/* Revealed Dishes Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {revealedItems.map((food, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-left space-y-3 shadow-xl">
                  <div className="relative h-40 rounded-xl overflow-hidden">
                    <img src={food.image_url} alt={food.name} className="w-full h-full object-cover" />
                    <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-orange-500 text-white font-black text-[10px] uppercase">
                      Mystery Pick #{idx + 1}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-base font-black text-white">{food.name}</h4>
                    <p className="text-xs font-bold text-zinc-400 mt-0.5">{food.category} • ⭐ {food.rating}</p>
                    <p className="text-xs text-orange-400 font-extrabold mt-1">{food.price_range}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Scratch Card Discount Coupon Section */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-rose-500/20 border border-amber-500/40 max-w-lg mx-auto space-y-3">
              <div className="flex items-center justify-center space-x-2 text-xs font-black uppercase text-amber-400">
                <Ticket className="w-4 h-4" />
                <span>Scratch Card Discount Voucher</span>
              </div>

              {!scratchRevealed ? (
                <div
                  onClick={() => setScratchRevealed(true)}
                  className="p-6 rounded-2xl bg-zinc-800 border-2 border-dashed border-amber-400 cursor-pointer hover:bg-zinc-700 transition text-center space-y-2"
                >
                  <Sparkles className="w-8 h-8 text-amber-400 mx-auto animate-bounce" />
                  <p className="text-xs font-black text-white">Click / Scratch to Reveal Coupon Code!</p>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-amber-500 text-zinc-950 font-black text-xl font-mono tracking-widest animate-scaleUp shadow-xl">
                  🎁 {discountCode} (GET 25% OFF)
                </div>
              )}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
              <button
                onClick={handleAddAllToCart}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-sm shadow-xl transition flex items-center justify-center space-x-2"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Add Mystery Feast to Cart</span>
              </button>

              <button
                onClick={handleUnbox}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-zinc-800 hover:bg-zinc-700 text-white font-black text-sm shadow-xl transition flex items-center justify-center space-x-2"
              >
                <RefreshCw className="w-5 h-5" />
                <span>Unbox Another Mystery Box</span>
              </button>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
