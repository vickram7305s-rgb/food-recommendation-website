import React, { useState, useEffect } from 'react';
import { Gavel, Clock, Flame, TrendingUp, Trophy, Sparkles, CheckCircle2, DollarSign, ChevronRight, AlertCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function FoodAuctionPage() {
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState('active');

  const [auctions, setAuctions] = useState([
    {
      id: 'auc-1',
      title: '7-Course Omakase Chef Experience (For 2)',
      restaurant: 'Kurobuta Fine Japanese Dining',
      originalPrice: 4500,
      currentBid: 1850,
      highestBidder: 'Alex R. (XP Lv 14)',
      totalBids: 24,
      secondsLeft: 345, // ~5 mins
      image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80',
      description: 'Exclusive private chef table including Wagyu A5 nigiri, Toro sashimi, and Matcha Gold Leaf dessert.',
      bids: [
        { bidder: 'Alex R.', amount: 1850, time: '1 min ago' },
        { bidder: 'Maya S.', amount: 1750, time: '3 mins ago' },
        { bidder: 'Dev K.', amount: 1600, time: '7 mins ago' }
      ]
    },
    {
      id: 'auc-2',
      title: 'Woodfired Truffle & Lobster Tagliatelle',
      restaurant: 'L’Osteria Del Sole',
      originalPrice: 2200,
      currentBid: 950,
      highestBidder: 'Priya M.',
      totalBids: 18,
      secondsLeft: 820, // ~13 mins
      image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80',
      description: 'Handmade tagliatelle infused with fresh black truffle tapenade and whole poached butter lobster.',
      bids: [
        { bidder: 'Priya M.', amount: 950, time: '4 mins ago' },
        { bidder: 'Sam T.', amount: 900, time: '8 mins ago' }
      ]
    },
    {
      id: 'auc-3',
      title: 'Smoky BBQ Pitmaster Platter Special',
      restaurant: 'Texan Smokehouse & Grill',
      originalPrice: 1800,
      currentBid: 720,
      highestBidder: 'Rohan G.',
      totalBids: 14,
      secondsLeft: 120, // ~2 mins
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
      description: '14-hour slow-smoked brisket, pork baby back ribs, cornbread, and honey jalapeño slaw.',
      bids: [
        { bidder: 'Rohan G.', amount: 720, time: '30s ago' },
        { bidder: 'Chris P.', amount: 680, time: '2 mins ago' }
      ]
    }
  ]);

  const [selectedAuction, setSelectedAuction] = useState(auctions[0]);
  const [bidAmount, setBidAmount] = useState(selectedAuction.currentBid + 50);
  const [bidSuccessMessage, setBidSuccessMessage] = useState('');

  // Countdown timer loop
  useEffect(() => {
    const timer = setInterval(() => {
      setAuctions(prev =>
        prev.map(item => ({
          ...item,
          secondsLeft: Math.max(0, item.secondsLeft - 1)
        }))
      );
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Sync selected auction seconds
  useEffect(() => {
    const updated = auctions.find(a => a.id === selectedAuction.id);
    if (updated) {
      setSelectedAuction(updated);
    }
  }, [auctions]);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handlePlaceBid = (e) => {
    e.preventDefault();
    if (bidAmount <= selectedAuction.currentBid) return;

    const newBidObj = {
      bidder: 'You (Current User)',
      amount: Number(bidAmount),
      time: 'Just now'
    };

    setAuctions(prev =>
      prev.map(item => {
        if (item.id === selectedAuction.id) {
          return {
            ...item,
            currentBid: Number(bidAmount),
            highestBidder: 'You',
            totalBids: item.totalBids + 1,
            bids: [newBidObj, ...item.bids]
          };
        }
        return item;
      })
    );

    setBidSuccessMessage(`🎉 High Bid Placed! You are now the top bidder at ₹${bidAmount}`);
    setBidAmount(Number(bidAmount) + 50);

    setTimeout(() => {
      setBidSuccessMessage('');
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-zinc-900/5 to-white dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 text-zinc-800 dark:text-zinc-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-orange-500/20 text-orange-600 dark:text-orange-400 font-extrabold text-xs tracking-wider uppercase border border-orange-500/30">
            <Gavel className="w-4 h-4 text-orange-500 animate-bounce" />
            <span>Live Chef Special Bidding House</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight bg-gradient-to-r from-orange-600 via-rose-500 to-amber-500 bg-clip-text text-transparent">
            Flash Food Auction Arena
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Bid live on limited 5-star chef tasting menus, surplus gourmet dishes, and luxury combos before the timer hits zero! Save up to 70% off retail prices.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Active Auctions List */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-xl font-black text-zinc-900 dark:text-white flex items-center space-x-2">
              <Flame className="w-5 h-5 text-orange-500" />
              <span>Live Bidding Items</span>
            </h2>

            <div className="space-y-4">
              {auctions.map((auc) => {
                const isSelected = auc.id === selectedAuction.id;
                return (
                  <div
                    key={auc.id}
                    onClick={() => {
                      setSelectedAuction(auc);
                      setBidAmount(auc.currentBid + 50);
                    }}
                    className={`p-4 sm:p-5 rounded-3xl bg-white dark:bg-zinc-900 border transition-all cursor-pointer flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-5 ${
                      isSelected
                        ? 'border-orange-500 ring-2 ring-orange-500/30 shadow-xl'
                        : 'border-zinc-200 dark:border-zinc-800 hover:border-orange-300'
                    }`}
                  >
                    <div className="relative w-full sm:w-44 h-36 rounded-2xl overflow-hidden shrink-0">
                      <img src={auc.image} alt={auc.title} className="w-full h-full object-cover" />
                      <div className="absolute top-2 left-2 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-white font-extrabold text-[10px] flex items-center space-x-1">
                        <Clock className="w-3 h-3 text-amber-400" />
                        <span>{formatTime(auc.secondsLeft)}</span>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-between space-y-2">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-black uppercase text-orange-600 dark:text-orange-400 tracking-wider">
                            {auc.restaurant}
                          </span>
                          <span className="text-xs font-semibold text-zinc-400 line-through">
                            ₹{auc.originalPrice}
                          </span>
                        </div>
                        <h3 className="font-extrabold text-base text-zinc-900 dark:text-white line-clamp-1">
                          {auc.title}
                        </h3>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 mt-1">
                          {auc.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-zinc-800">
                        <div>
                          <p className="text-[10px] text-zinc-400 uppercase font-bold">Current Top Bid</p>
                          <p className="text-lg font-black text-orange-600 dark:text-orange-400">
                            ₹{auc.currentBid}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] text-zinc-400 uppercase font-bold">{auc.totalBids} Bids Placed</p>
                          <p className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                            Leading: {auc.highestBidder}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Selected Bidding Console */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 shadow-2xl border border-orange-200/80 dark:border-zinc-800 space-y-6 sticky top-24">
              
              {/* Header Info */}
              <div className="flex items-center justify-between pb-4 border-b border-zinc-100 dark:border-zinc-800">
                <span className="text-xs font-black uppercase text-orange-600 tracking-wider flex items-center space-x-1">
                  <Gavel className="w-4 h-4 text-orange-500" />
                  <span>Auction Terminal</span>
                </span>
                <div className="px-3 py-1 rounded-full bg-red-100 text-red-600 dark:bg-red-950/60 dark:text-red-400 font-extrabold text-xs flex items-center space-x-1.5 animate-pulse">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Ends in {formatTime(selectedAuction.secondsLeft)}</span>
                </div>
              </div>

              {/* Dish Preview */}
              <div className="space-y-2">
                <h3 className="text-xl font-black text-zinc-900 dark:text-white">
                  {selectedAuction.title}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {selectedAuction.restaurant}
                </p>
              </div>

              {/* Price Stats Box */}
              <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-orange-50/60 dark:bg-zinc-800/60 border border-orange-200/50 dark:border-zinc-700">
                <div>
                  <p className="text-[10px] font-bold uppercase text-zinc-400">Retail Worth</p>
                  <p className="text-base font-extrabold text-zinc-500 line-through">₹{selectedAuction.originalPrice}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase text-orange-600">Current Highest Bid</p>
                  <p className="text-2xl font-black text-orange-600 dark:text-orange-400">₹{selectedAuction.currentBid}</p>
                </div>
              </div>

              {/* Bid Success Banner */}
              {bidSuccessMessage && (
                <div className="p-3.5 rounded-xl bg-green-100 text-green-800 dark:bg-green-950/70 dark:text-green-300 font-extrabold text-xs flex items-center space-x-2 animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{bidSuccessMessage}</span>
                </div>
              )}

              {/* Place Bid Controls */}
              <form onSubmit={handlePlaceBid} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-zinc-700 dark:text-zinc-300">
                    Your Bid Amount (₹)
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="number"
                      min={selectedAuction.currentBid + 10}
                      step="10"
                      value={bidAmount}
                      onChange={(e) => setBidAmount(Number(e.target.value))}
                      className="flex-1 px-4 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 font-black text-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-zinc-900 dark:text-white"
                    />
                    <button
                      type="button"
                      onClick={() => setBidAmount(selectedAuction.currentBid + 50)}
                      className="px-3 py-2 rounded-xl bg-orange-100 dark:bg-zinc-800 font-bold text-xs text-orange-700 dark:text-orange-400 hover:bg-orange-200 transition"
                    >
                      +₹50
                    </button>
                    <button
                      type="button"
                      onClick={() => setBidAmount(selectedAuction.currentBid + 100)}
                      className="px-3 py-2 rounded-xl bg-orange-100 dark:bg-zinc-800 font-bold text-xs text-orange-700 dark:text-orange-400 hover:bg-orange-200 transition"
                    >
                      +₹100
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 text-white font-black text-sm shadow-lg shadow-orange-500/25 hover:scale-[1.01] active:scale-95 transition flex items-center justify-center space-x-2"
                >
                  <Gavel className="w-5 h-5" />
                  <span>Submit Outbid Offer (₹{bidAmount})</span>
                </button>
              </form>

              {/* Bidding History Leaderboard */}
              <div className="space-y-3 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                <h4 className="text-xs font-black uppercase tracking-wider text-zinc-500 flex items-center space-x-1.5">
                  <Trophy className="w-4 h-4 text-amber-500" />
                  <span>Live Bidding History</span>
                </h4>
                <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                  {selectedAuction.bids.map((b, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 text-xs">
                      <div className="flex items-center space-x-2">
                        <span className="w-5 h-5 rounded-full bg-orange-100 dark:bg-zinc-700 text-orange-600 dark:text-orange-400 font-bold text-[10px] flex items-center justify-center">
                          #{idx + 1}
                        </span>
                        <span className="font-extrabold text-zinc-800 dark:text-zinc-200">{b.bidder}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-black text-orange-600 dark:text-orange-400">₹{b.amount}</span>
                        <span className="text-[10px] text-zinc-400 block">{b.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
