import React, { useState, useEffect } from 'react';
import { Users, Clock, QrCode, AlertCircle, CheckCircle2, Sparkles, PhoneCall, RefreshCw, Send, Ticket, Download, BellRing } from 'lucide-react';

export default function LiveWaitlistPage() {
  const [restaurants, setRestaurants] = useState([]);
  const [selectedRestId, setSelectedRestId] = useState('');
  const [partySize, setPartySize] = useState(2);
  const [specialRequests, setSpecialRequests] = useState('');
  const [joined, setJoined] = useState(false);
  const [queuePass, setQueuePass] = useState(null);
  const [countdownMins, setCountdownMins] = useState(15);

  useEffect(() => {
    fetch('/api/restaurants')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data.length > 0) {
          setRestaurants(data.data);
          setSelectedRestId(data.data[0].id.toString());
        }
      })
      .catch((err) => console.error('Error loading restaurants:', err));
  }, []);

  // Live countdown timer effect
  useEffect(() => {
    let interval = null;
    if (joined && countdownMins > 0) {
      interval = setInterval(() => {
        setCountdownMins((prev) => Math.max(0, prev - 1));
      }, 60000); // 1 min interval simulation
    }
    return () => clearInterval(interval);
  }, [joined, countdownMins]);

  const handleJoinQueue = (e) => {
    e.preventDefault();
    const activeRest = restaurants.find((r) => r.id.toString() === selectedRestId) || { name: 'The Spicy Truffle Bistro', address: 'Church Street, Bengaluru' };
    const randomTokenNum = `A-${Math.floor(12 + Math.random() * 8)}`;
    const randomServing = `A-${Math.floor(8 + Math.random() * 3)}`;
    const estWait = Math.floor(10 + Math.random() * 15);

    const newPass = {
      tokenNumber: randomTokenNum,
      currentlyServing: randomServing,
      partiesAhead: 3,
      estimatedWaitMins: estWait,
      partySize: partySize,
      restaurantName: activeRest.name,
      restaurantAddress: activeRest.address,
      specialRequests: specialRequests || 'Standard Dining Table',
      status: 'Queue Active',
      passId: `TICKET-${Math.random().toString(36).substring(2, 9).toUpperCase()}`
    };

    setQueuePass(newPass);
    setCountdownMins(estWait);
    setJoined(true);
  };

  const handleCancelWaitlist = () => {
    if (window.confirm('Are you sure you want to cancel your virtual queue ticket pass?')) {
      setJoined(false);
      setQueuePass(null);
    }
  };

  const handleSimulateAdvancement = () => {
    if (!queuePass) return;
    const newAhead = Math.max(0, queuePass.partiesAhead - 1);
    setQueuePass({
      ...queuePass,
      partiesAhead: newAhead,
      currentlyServing: newAhead === 0 ? queuePass.tokenNumber : `A-${parseInt(queuePass.currentlyServing.split('-')[1]) + 1}`
    });
    setCountdownMins((prev) => Math.max(0, prev - 4));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white shadow-2xl space-y-3 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-15 pointer-events-none">
          <Ticket className="w-56 h-56 text-white" />
        </div>
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-black uppercase tracking-wider">
          <Clock className="w-4 h-4 animate-spin-slow" />
          <span>Virtual Table Queue & Reservation System</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">Smart Virtual Waitlist Pass</h1>
        <p className="text-sm sm:text-base font-semibold text-zinc-100 max-w-2xl">
          Skip long restaurant lines. Reserve your virtual queue ticket pass remotely, track live position countdowns, and get SMS alerts when your table is ready.
        </p>
      </div>

      {/* Main Content Area */}
      {joined && queuePass ? (
        <div className="max-w-3xl mx-auto space-y-6">
          
          {/* Digital Queue Pass Card Ticket */}
          <div className="glass-panel p-8 sm:p-10 rounded-3xl border-2 border-orange-500/40 shadow-2xl space-y-8 bg-gradient-to-b from-zinc-900 to-zinc-950 text-white relative overflow-hidden">
            
            {/* Top Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-zinc-800">
              <div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-black text-xs uppercase tracking-wider border border-emerald-500/40 flex items-center space-x-1.5 w-fit">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>VIP Waitlist Ticket Active</span>
                </span>
                <h2 className="text-2xl font-black text-white mt-2">{queuePass.restaurantName}</h2>
                <p className="text-xs text-zinc-400">{queuePass.restaurantAddress}</p>
              </div>

              <div className="text-right">
                <span className="text-[10px] font-black uppercase text-orange-400 tracking-wider">Your Queue Pass Token</span>
                <p className="text-4xl font-black font-mono text-orange-500 mt-0.5">{queuePass.tokenNumber}</p>
                <span className="text-[10px] text-zinc-500 font-mono">{queuePass.passId}</span>
              </div>
            </div>

            {/* Live Progress Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-zinc-800/80 border border-zinc-700/80 text-center">
                <span className="text-[10px] font-black uppercase text-zinc-400">Currently Serving</span>
                <h3 className="text-2xl font-black font-mono text-white mt-1">{queuePass.currentlyServing}</h3>
              </div>

              <div className="p-4 rounded-2xl bg-orange-500/10 border border-orange-500/30 text-center">
                <span className="text-[10px] font-black uppercase text-orange-400">Parties Ahead Of You</span>
                <h3 className="text-2xl font-black font-mono text-orange-400 mt-1">
                  {queuePass.partiesAhead === 0 ? '🎉 YOUR TABLE IS READY!' : `${queuePass.partiesAhead} Parties`}
                </h3>
              </div>

              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-center">
                <span className="text-[10px] font-black uppercase text-amber-400">Estimated Waiting Time</span>
                <h3 className="text-2xl font-black font-mono text-amber-400 mt-1">
                  ~{countdownMins} mins
                </h3>
              </div>
            </div>

            {/* QR Code Boarding Pass Simulation */}
            <div className="p-6 rounded-2xl bg-white text-zinc-950 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-zinc-950 p-2 rounded-xl shrink-0 flex items-center justify-center text-white">
                  <QrCode className="w-16 h-16 text-orange-500" />
                </div>
                <div>
                  <h4 className="text-base font-black">Scan at Host Counter</h4>
                  <p className="text-xs text-zinc-600 font-bold mt-0.5">Show this QR pass upon arrival for instant table seating.</p>
                  <p className="text-[11px] font-bold text-orange-600 mt-1">Party Size: {queuePass.partySize} Guests • {queuePass.specialRequests}</p>
                </div>
              </div>

              <button
                onClick={() => alert(`Virtual Pass Ticket ${queuePass.passId} saved to your device!`)}
                className="px-4 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shrink-0 flex items-center space-x-1.5 shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>Save Pass</span>
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-zinc-800">
              <button
                onClick={handleSimulateAdvancement}
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider shadow-lg flex items-center justify-center space-x-2"
              >
                <BellRing className="w-4 h-4" />
                <span>Simulate Table Advance</span>
              </button>

              <button
                onClick={handleCancelWaitlist}
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 font-bold text-xs"
              >
                Cancel Waitlist Token
              </button>
            </div>

          </div>
        </div>
      ) : (
        /* Form to Join Queue */
        <div className="glass-card p-8 rounded-3xl max-w-xl mx-auto space-y-6 border border-zinc-200 dark:border-zinc-800 shadow-xl">
          <div className="space-y-1">
            <h3 className="text-xl font-black text-zinc-900 dark:text-white">Get Virtual Waitlist Token</h3>
            <p className="text-xs font-bold text-zinc-500">Pick restaurant & party size to reserve your spot in line.</p>
          </div>

          <form onSubmit={handleJoinQueue} className="space-y-4">
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-zinc-500 mb-1">
                Select Restaurant
              </label>
              <select
                value={selectedRestId}
                onChange={(e) => setSelectedRestId(e.target.value)}
                className="w-full p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-xs font-bold text-zinc-900 dark:text-white focus:outline-none focus:border-orange-500"
              >
                {restaurants.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({r.address})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-zinc-500 mb-1">
                Party Size (Number of Guests)
              </label>
              <input
                type="number"
                min="1"
                max="16"
                value={partySize}
                onChange={(e) => setPartySize(Number(e.target.value))}
                className="w-full p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-xs font-bold text-zinc-900 dark:text-white focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-zinc-500 mb-1">
                Special Seating Preferences (Optional)
              </label>
              <input
                type="text"
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder="e.g. Window table, High chair for toddler, Quiet corner"
                className="w-full p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-xs font-bold text-zinc-900 dark:text-white focus:outline-none focus:border-orange-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-black text-xs uppercase tracking-wider shadow-xl hover:opacity-95 transition"
            >
              Issue Virtual Queue Ticket Pass
            </button>
          </form>
        </div>
      )}

    </div>
  );
}
