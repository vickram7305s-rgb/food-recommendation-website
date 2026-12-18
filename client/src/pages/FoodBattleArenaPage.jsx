import React, { useState, useEffect } from 'react';
import { 
  Swords, Trophy, Sparkles, Flame, CheckCircle2, RotateCcw, 
  ArrowRight, Crown, Utensils, Award, Star, Heart
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FoodBattleArenaPage() {
  const [foods, setFoods] = useState([]);
  const [bracket, setBracket] = useState([]);
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);
  const [currentRound, setCurrentRound] = useState(1); // 1 = Quarterfinals (4 matches), 2 = Semifinals (2 matches), 3 = Finals (1 match)
  const [nextRoundWinners, setNextRoundWinners] = useState([]);
  const [champion, setChampion] = useState(null);
  const [leaderboard, setLeaderboard] = useState([
    { name: 'Truffle Butter Tagliatelle', wins: 142, votesPercent: 94, image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400' },
    { name: 'Woodfired Margherita Pizza', wins: 128, votesPercent: 91, image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=400' },
    { name: 'Hyderabadi Dum Biryani', wins: 119, votesPercent: 88, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400' },
    { name: 'Matcha Boba Ice Cream', wins: 95, votesPercent: 82, image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400' }
  ]);

  useEffect(() => {
    fetch('/api/foods')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data.length >= 8) {
          initializeTournament(data.data);
        }
      })
      .catch((err) => console.error('Error loading foods:', err));
  }, []);

  const initializeTournament = (foodList) => {
    // Pick 8 random dishes for 8-slot quarterfinal bracket
    const shuffled = [...foodList].sort(() => 0.5 - Math.random()).slice(0, 8);
    const matches = [
      [shuffled[0], shuffled[1]],
      [shuffled[2], shuffled[3]],
      [shuffled[4], shuffled[5]],
      [shuffled[6], shuffled[7]]
    ];
    setFoods(shuffled);
    setBracket(matches);
    setCurrentMatchIndex(0);
    setCurrentRound(1);
    setNextRoundWinners([]);
    setChampion(null);
  };

  const handlePickWinner = (winnerFood) => {
    const updatedWinners = [...nextRoundWinners, winnerFood];
    setNextRoundWinners(updatedWinners);

    if (currentMatchIndex + 1 < bracket.length) {
      // Move to next match in current round
      setCurrentMatchIndex(currentMatchIndex + 1);
    } else {
      // Current round finished!
      if (updatedWinners.length === 1) {
        // We have a champion!
        setChampion(updatedWinners[0]);
      } else {
        // Move to next round
        const newMatches = [];
        for (let i = 0; i < updatedWinners.length; i += 2) {
          newMatches.push([updatedWinners[i], updatedWinners[i + 1]]);
        }
        setBracket(newMatches);
        setCurrentMatchIndex(0);
        setCurrentRound(currentRound + 1);
        setNextRoundWinners([]);
      }
    }
  };

  const activeMatch = bracket[currentMatchIndex] || [];
  const foodA = activeMatch[0];
  const foodB = activeMatch[1];

  const roundTitles = {
    1: 'Quarterfinals (Round of 8)',
    2: 'Semifinals (Top 4)',
    3: '🏆 GRAND FINAL BATTLE'
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fadeIn">
      
      {/* Hero Header */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-red-600 via-orange-600 to-amber-500 text-white shadow-2xl relative overflow-hidden space-y-3">
        <div className="absolute top-0 right-0 p-8 opacity-15 pointer-events-none">
          <Swords className="w-56 h-56 text-white" />
        </div>
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-black uppercase tracking-wider">
          <Flame className="w-4 h-4 text-amber-300 animate-bounce" />
          <span>Interactive Food Battle Arena</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">AI Food Tournament Bracket</h1>
        <p className="text-sm sm:text-base font-semibold text-zinc-100 max-w-2xl">
          Can't decide what to eat? Put dishes head-to-head in a knockout tournament bracket and crown the ultimate champion meal for your mood!
        </p>
      </div>

      {/* Main Tournament Play Area */}
      {!champion ? (
        <div className="space-y-8">
          
          {/* Progress Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-6 rounded-3xl glass-card border border-zinc-200 dark:border-zinc-800 shadow-lg">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-orange-600 dark:text-orange-400">
                {roundTitles[currentRound]}
              </span>
              <h2 className="text-xl font-black text-zinc-900 dark:text-white mt-0.5">
                Match {currentMatchIndex + 1} of {bracket.length}
              </h2>
            </div>

            <button
              onClick={() => initializeTournament(foods.length > 0 ? foods : [])}
              className="px-4 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-orange-500 hover:text-white font-bold text-xs flex items-center space-x-2 transition"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Restart Tournament</span>
            </button>
          </div>

          {/* Versus Matchup Arena */}
          {foodA && foodB && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
              
              {/* VS Badge Floating Center */}
              <div className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-16 h-16 rounded-full bg-gradient-to-tr from-red-600 to-orange-500 text-white font-black text-xl items-center justify-center shadow-2xl border-4 border-white dark:border-zinc-900 animate-pulse">
                VS
              </div>

              {/* Fighter Dish A */}
              <div className="glass-panel p-6 rounded-3xl border-2 border-transparent hover:border-orange-500 shadow-xl transition-all group flex flex-col justify-between space-y-6 bg-white dark:bg-zinc-900">
                <div className="relative h-64 rounded-2xl overflow-hidden shadow-inner">
                  <img
                    src={foodA.image_url}
                    alt={foodA.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-orange-500 text-white font-black text-xs uppercase">
                    {foodA.category}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-2xl font-black">{foodA.name}</h3>
                    <p className="text-xs font-bold opacity-80 mt-1">{foodA.cuisine} • ⭐ {foodA.rating}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs font-bold text-zinc-600 dark:text-zinc-400">
                    <span>Mood Match: 🔥 96%</span>
                    <span className="text-orange-600 dark:text-orange-400 font-extrabold">{foodA.price_range}</span>
                  </div>

                  <button
                    onClick={() => handlePickWinner(foodA)}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-black text-sm shadow-xl hover:opacity-95 transition-all flex items-center justify-center space-x-2"
                  >
                    <Heart className="w-5 h-5 fill-white" />
                    <span>Vote & Advance {foodA.name.split(' ')[0]}</span>
                  </button>
                </div>
              </div>

              {/* Fighter Dish B */}
              <div className="glass-panel p-6 rounded-3xl border-2 border-transparent hover:border-orange-500 shadow-xl transition-all group flex flex-col justify-between space-y-6 bg-white dark:bg-zinc-900">
                <div className="relative h-64 rounded-2xl overflow-hidden shadow-inner">
                  <img
                    src={foodB.image_url}
                    alt={foodB.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-rose-500 text-white font-black text-xs uppercase">
                    {foodB.category}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-2xl font-black">{foodB.name}</h3>
                    <p className="text-xs font-bold opacity-80 mt-1">{foodB.cuisine} • ⭐ {foodB.rating}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs font-bold text-zinc-600 dark:text-zinc-400">
                    <span>Mood Match: ⚡ 94%</span>
                    <span className="text-rose-600 dark:text-rose-400 font-extrabold">{foodB.price_range}</span>
                  </div>

                  <button
                    onClick={() => handlePickWinner(foodB)}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-500 to-amber-500 text-white font-black text-sm shadow-xl hover:opacity-95 transition-all flex items-center justify-center space-x-2"
                  >
                    <Heart className="w-5 h-5 fill-white" />
                    <span>Vote & Advance {foodB.name.split(' ')[0]}</span>
                  </button>
                </div>
              </div>

            </div>
          )}

        </div>
      ) : (
        /* Winner Champion Modal Card */
        <div className="p-10 rounded-3xl bg-gradient-to-b from-amber-500/20 via-orange-500/10 to-transparent border-2 border-amber-500/40 text-center space-y-6 shadow-2xl animate-scaleUp max-w-3xl mx-auto">
          <div className="inline-flex p-4 rounded-full bg-amber-500 text-zinc-950 font-black text-3xl shadow-xl animate-bounce mx-auto">
            <Trophy className="w-12 h-12" />
          </div>

          <div>
            <span className="text-xs font-black uppercase tracking-widest text-amber-600 dark:text-amber-400">
              👑 Tournament Champion Crowned
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-zinc-900 dark:text-white mt-1">
              {champion.name}
            </h2>
            <p className="text-sm font-semibold text-zinc-600 dark:text-zinc-300 mt-2">
              Defeated 7 opponents across 3 tournament rounds to claim the title of ultimate dish!
            </p>
          </div>

          <div className="relative h-72 rounded-3xl overflow-hidden max-w-md mx-auto shadow-2xl border-4 border-amber-500/30">
            <img src={champion.image_url} alt={champion.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 inset-x-4 text-white text-left">
              <span className="text-xs font-black uppercase text-amber-400">{champion.category}</span>
              <h4 className="text-xl font-black">{champion.name}</h4>
              <p className="text-xs font-bold text-zinc-300">{champion.price_range} • ⭐ {champion.rating}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <Link
              to={`/foods/${champion.id}`}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-sm shadow-xl transition flex items-center justify-center space-x-2"
            >
              <Utensils className="w-5 h-5" />
              <span>Order Winner Meal Now</span>
            </Link>

            <button
              onClick={() => initializeTournament(foods)}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-zinc-900 hover:bg-zinc-800 text-white font-black text-sm shadow-xl transition flex items-center justify-center space-x-2"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Play Next Battle Round</span>
            </button>
          </div>
        </div>
      )}

      {/* Global Community Tournament Leaderboard */}
      <div className="glass-card p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-black text-zinc-900 dark:text-white flex items-center space-x-2">
            <Crown className="w-5 h-5 text-amber-500" />
            <span>Community Tournament Hall of Fame</span>
          </h3>
          <span className="text-xs font-bold text-zinc-500">Updated Hourly</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {leaderboard.map((item, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 flex space-x-3 items-center">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-md">
                #{idx + 1}
              </span>
              <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
              <div className="min-w-0 flex-1">
                <h4 className="text-xs font-black text-zinc-900 dark:text-white truncate">{item.name}</h4>
                <p className="text-[10px] font-bold text-orange-600 dark:text-orange-400">{item.wins} Battle Victories ({item.votesPercent}% Win Rate)</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
