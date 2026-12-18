import React, { useState } from 'react';
import { Sparkles, Trophy, RefreshCw, Utensils, Zap, Play } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function SpinFoodWheel({ onSelectFood }) {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [winner, setWinner] = useState(null);

  const wheelItems = [
    { name: 'Creamy Truffle Risotto', mood: 'Comfort / Stressed', color: 'bg-amber-500' },
    { name: 'Sizzling Dragon Noodles', mood: 'Adventurous', color: 'bg-rose-500' },
    { name: 'Cheesy Pepperoni Pizza', mood: 'Party / Happy', color: 'bg-orange-500' },
    { name: 'Golden Turmeric Dal', mood: 'Soothing / Healthy', color: 'bg-yellow-500' },
    { name: 'Fresh Avocado Bowl', mood: 'Energetic / Fit', color: 'bg-emerald-500' },
    { name: 'Hot Chocolate Lava Cake', mood: 'Sweet Cravings', color: 'bg-pink-500' }
  ];

  const handleSpin = () => {
    if (spinning) return;
    setSpinning(true);
    setWinner(null);

    const randomDegrees = 1440 + Math.floor(Math.random() * 360);
    const newRotation = rotation + randomDegrees;
    setRotation(newRotation);

    setTimeout(() => {
      setSpinning(false);
      const actualDegree = newRotation % 360;
      const index = Math.floor((360 - (actualDegree % 360)) / (360 / wheelItems.length)) % wheelItems.length;
      const chosen = wheelItems[index];
      setWinner(chosen);

      // Trigger Celebration Confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // ignore
      }
    }, 3500);
  };

  return (
    <div className="glass-panel p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl space-y-6 text-center">
      
      <div className="space-y-1">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 font-extrabold text-xs uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin-slow" />
          <span>Decision Paralysis Solver</span>
        </div>
        <h3 className="text-2xl md:text-3xl font-black text-zinc-900 dark:text-white">
          Spin the Wheel of Food 🎡
        </h3>
        <p className="text-xs text-zinc-500 max-w-md mx-auto">
          Can't decide what to eat today? Let the Wheel of Food pick your perfect meal match!
        </p>
      </div>

      {/* Spinner Wheel View */}
      <div className="relative w-64 h-64 mx-auto my-4 flex items-center justify-center">
        {/* Pointer */}
        <div className="absolute -top-3 z-30 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[20px] border-t-orange-600 drop-shadow-md" />

        {/* Outer Wheel Circle */}
        <div
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: spinning ? 'transform 3.5s cubic-bezier(0.15, 0.9, 0.2, 1)' : 'none'
          }}
          className="w-full h-full rounded-full border-4 border-white dark:border-zinc-800 shadow-2xl relative overflow-hidden flex items-center justify-center bg-gradient-to-tr from-orange-500 via-amber-500 to-rose-500"
        >
          {wheelItems.map((item, idx) => {
            const angle = (360 / wheelItems.length) * idx;
            return (
              <div
                key={idx}
                style={{ transform: `rotate(${angle}deg)` }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="text-[11px] font-black text-white px-2 py-1 transform -rotate-90 origin-center drop-shadow-md">
                  {item.name.split(' ')[0]}
                </div>
              </div>
            );
          })}
        </div>

        {/* Center Spin Button */}
        <button
          onClick={handleSpin}
          disabled={spinning}
          className="absolute z-20 w-16 h-16 rounded-full bg-white dark:bg-zinc-900 text-orange-600 dark:text-orange-400 font-black text-xs shadow-2xl border-4 border-orange-500 hover:scale-105 transition-transform flex items-center justify-center flex-col"
        >
          {spinning ? (
            <RefreshCw className="w-5 h-5 animate-spin" />
          ) : (
            <>
              <Zap className="w-4 h-4 fill-current" />
              <span>SPIN</span>
            </>
          )}
        </button>
      </div>

      {/* Winner Modal Banner */}
      {winner && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 text-white shadow-xl space-y-3 animate-fadeIn">
          <div className="flex items-center justify-center space-x-2">
            <Trophy className="w-5 h-5 text-amber-200" />
            <span className="text-xs font-black uppercase tracking-wider">Winning Match Found!</span>
          </div>
          <h4 className="text-2xl font-black">{winner.name}</h4>
          <p className="text-xs opacity-90">Matched Mood: {winner.mood}</p>
          <div className="pt-2 flex justify-center space-x-2">
            <button
              onClick={() => onSelectFood && onSelectFood(winner)}
              className="px-6 py-2.5 rounded-xl bg-white text-orange-600 font-black text-xs shadow-md hover:bg-orange-50 transition"
            >
              Order / Reserve Table Now →
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
