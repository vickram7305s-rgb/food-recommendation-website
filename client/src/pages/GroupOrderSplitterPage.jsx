import React, { useState } from 'react';
import { Users, Plus, QrCode, CheckCircle2, Copy, Send, CreditCard, DollarSign, Calculator, Share2, AlertCircle } from 'lucide-react';

export default function GroupOrderSplitterPage() {
  const [roomCode, setRoomCode] = useState('FOOD-8492');
  const [copied, setCopied] = useState(false);

  // Group Members
  const [members, setMembers] = useState([
    { id: '1', name: 'Vikram (You)', isHost: true, paid: true, avatar: '👑' },
    { id: '2', name: 'Ananya Sharma', isHost: false, paid: false, avatar: '👩' },
    { id: '3', name: 'Rahul Verma', isHost: false, paid: true, avatar: '👨' },
    { id: '4', name: 'Priya Patel', isHost: false, paid: false, avatar: '👩‍🦰' }
  ]);

  const [newMemberName, setNewMemberName] = useState('');

  // Cart Items with assigned member IDs
  const [items, setItems] = useState([
    { id: 1, name: 'Truffle Mushroom Risotto', price: 380, assignedTo: ['1', '2'] },
    { id: 2, name: 'Spicy Chicken Biryani Bowl', price: 320, assignedTo: ['3'] },
    { id: 3, name: 'Wood-Fired Pepperoni Pizza', price: 450, assignedTo: ['1', '2', '3', '4'] },
    { id: 4, name: 'Matcha Boba Tea', price: 160, assignedTo: ['4'] },
    { id: 5, name: 'Belgian Chocolate Waffle', price: 210, assignedTo: ['2', '4'] }
  ]);

  const [splitMode, setSplitMode] = useState('itemized'); // 'itemized' | 'equal'
  const [tipPercentage, setTipPercentage] = useState(15);
  const [newDishName, setNewDishName] = useState('');
  const [newDishPrice, setNewDishPrice] = useState('');

  const taxRate = 0.08; // 8%
  const deliveryFee = 3.99;

  // Calculations
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const tax = subtotal * taxRate;
  const tip = subtotal * (tipPercentage / 100);
  const totalBill = subtotal + tax + tip + deliveryFee;

  // Individual Calculations
  const calculateMemberTotal = (memberId) => {
    if (splitMode === 'equal') {
      return totalBill / members.length;
    }

    let memberSubtotal = 0;
    items.forEach(item => {
      if (item.assignedTo.includes(memberId)) {
        memberSubtotal += item.price / item.assignedTo.length;
      }
    });

    const shareRatio = subtotal > 0 ? memberSubtotal / subtotal : 0;
    const memberTax = tax * shareRatio;
    const memberTip = tip * shareRatio;
    const memberDelivery = deliveryFee / members.length;

    return memberSubtotal + memberTax + memberTip + memberDelivery;
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(`Join our Mood2Food Group Order! Code: ${roomCode}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddMember = (e) => {
    e.preventDefault();
    if (newMemberName.trim()) {
      setMembers([
        ...members,
        { id: String(Date.now()), name: newMemberName.trim(), isHost: false, paid: false, avatar: '🧑' }
      ]);
      setNewMemberName('');
    }
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    if (newDishName.trim() && !isNaN(newDishPrice) && Number(newDishPrice) > 0) {
      setItems([
        ...items,
        {
          id: Date.now(),
          name: newDishName.trim(),
          price: Number(parseFloat(newDishPrice).toFixed(2)),
          assignedTo: members.map(m => m.id)
        }
      ]);
      setNewDishName('');
      setNewDishPrice('');
    }
  };

  const toggleItemAssignment = (itemId, memberId) => {
    setItems(items.map(item => {
      if (item.id === itemId) {
        const alreadyAssigned = item.assignedTo.includes(memberId);
        const updated = alreadyAssigned
          ? item.assignedTo.filter(id => id !== memberId)
          : [...item.assignedTo, memberId];
        return { ...item, assignedTo: updated.length > 0 ? updated : [memberId] };
      }
      return item;
    }));
  };

  const togglePaidStatus = (memberId) => {
    setMembers(members.map(m => m.id === memberId ? { ...m, paid: !m.paid } : m));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-bold uppercase tracking-wider">
          <Users className="w-4 h-4" />
          <span>Real-time Group Dining & Cart</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-zinc-100">
          Group Order & Bill Splitter
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
          Order together with friends, split items fairly, track who paid, and settle bills instantly via UPI or digital payments.
        </p>
      </div>

      {/* Room Code Banner */}
      <div className="glass-panel p-6 rounded-3xl flex flex-wrap items-center justify-between gap-4 border border-brand-500/20">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-500 to-amber-500 flex items-center justify-center text-white text-xl font-bold">
            👥
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold uppercase text-brand-600 dark:text-brand-400 tracking-wider">Active Group Session</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </div>
            <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 flex items-center space-x-2">
              <span>Room Code:</span>
              <span className="font-mono text-brand-500 tracking-widest bg-brand-50 dark:bg-brand-950 px-2.5 py-0.5 rounded-lg border border-brand-200">{roomCode}</span>
            </h2>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleCopyCode}
            className="px-4 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 text-xs font-bold text-zinc-800 dark:text-zinc-200 flex items-center space-x-2"
          >
            <Copy className="w-4 h-4" />
            <span>{copied ? 'Link Copied!' : 'Copy Invite Link'}</span>
          </button>
          <button
            onClick={() => alert('Reminder notification sent to unpaid group members!')}
            className="px-4 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold flex items-center space-x-2 shadow-lg shadow-brand-500/25"
          >
            <Send className="w-4 h-4" />
            <span>Nudge Unpaid Friends</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Group Members & Items */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Members Card */}
          <div className="glass-panel p-6 rounded-3xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100 flex items-center space-x-2">
                <Users className="w-5 h-5 text-brand-500" />
                <span>Group Members ({members.length})</span>
              </h3>
            </div>

            <form onSubmit={handleAddMember} className="flex gap-2">
              <input
                type="text"
                value={newMemberName}
                onChange={(e) => setNewMemberName(e.target.value)}
                placeholder="Add friend name..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-white dark:bg-zinc-800 text-xs border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:border-brand-500"
              />
              <button type="submit" className="px-4 py-2.5 rounded-xl bg-brand-500 text-white text-xs font-bold flex items-center space-x-1">
                <Plus className="w-4 h-4" />
                <span>Add</span>
              </button>
            </form>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {members.map((m) => (
                <div key={m.id} className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700/60 text-center space-y-1 relative">
                  <div className="text-2xl">{m.avatar}</div>
                  <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate">{m.name}</p>
                  <button
                    onClick={() => togglePaidStatus(m.id)}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      m.paid
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                        : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                    }`}
                  >
                    {m.paid ? '✓ Paid' : '⏳ Pending'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Group Cart Items */}
          <div className="glass-panel p-6 rounded-3xl space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100">Ordered Dishes ({items.length})</h3>
              <div className="flex bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl">
                <button
                  onClick={() => setSplitMode('itemized')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold ${splitMode === 'itemized' ? 'bg-brand-500 text-white' : 'text-zinc-600 dark:text-zinc-300'}`}
                >
                  Itemized Split
                </button>
                <button
                  onClick={() => setSplitMode('equal')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold ${splitMode === 'equal' ? 'bg-brand-500 text-white' : 'text-zinc-600 dark:text-zinc-300'}`}
                >
                  Equal Split
                </button>
              </div>
            </div>

            {/* Add Custom Item */}
            <form onSubmit={handleAddItem} className="flex gap-2">
              <input
                type="text"
                value={newDishName}
                onChange={(e) => setNewDishName(e.target.value)}
                placeholder="Dish name (e.g. Dessert Waffle)"
                className="flex-1 px-4 py-2.5 rounded-xl bg-white dark:bg-zinc-800 text-xs border border-zinc-200 dark:border-zinc-700"
              />
              <input
                type="number"
                step="0.01"
                value={newDishPrice}
                onChange={(e) => setNewDishPrice(e.target.value)}
                placeholder="Price (₹)"
                className="w-24 px-3 py-2.5 rounded-xl bg-white dark:bg-zinc-800 text-xs border border-zinc-200 dark:border-zinc-700"
              />
              <button type="submit" className="px-4 py-2.5 rounded-xl bg-brand-500 text-white text-xs font-bold">
                Add
              </button>
            </form>

            {/* Items List */}
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-700/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-zinc-900 dark:text-zinc-100">{item.name}</span>
                    <span className="font-mono font-bold text-sm text-brand-500">₹{item.price.toFixed(2)}</span>
                  </div>

                  {splitMode === 'itemized' && (
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Who Ate/Shared This?</span>
                      <div className="flex flex-wrap gap-1.5">
                        {members.map((m) => {
                          const isAssigned = item.assignedTo.includes(m.id);
                          return (
                            <button
                              key={m.id}
                              onClick={() => toggleItemAssignment(item.id, m.id)}
                              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                                isAssigned
                                  ? 'bg-brand-500 text-white shadow-sm'
                                  : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300'
                              }`}
                            >
                              {m.name.split(' ')[0]} {isAssigned ? '✓' : ''}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Individual Owed Summary & Payment QR */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6 border border-brand-500/20">
            <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100 flex items-center space-x-2">
              <Calculator className="w-5 h-5 text-brand-500" />
              <span>Bill Breakdown Per Person</span>
            </h3>

            {/* Tip Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">Add Driver & Staff Tip</label>
              <div className="grid grid-cols-4 gap-2">
                {[10, 15, 18, 20].map((pct) => (
                  <button
                    key={pct}
                    onClick={() => setTipPercentage(pct)}
                    className={`py-2 rounded-xl text-xs font-bold ${
                      tipPercentage === pct ? 'bg-amber-500 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
                    }`}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            </div>

            {/* Total Summary Box */}
            <div className="p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-800/80 space-y-2 text-xs">
              <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                <span>Items Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                <span>Tax (8%)</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                <span>Tip ({tipPercentage}%)</span>
                <span>₹{tip.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                <span>Delivery Fee</span>
                <span>₹{deliveryFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-black text-sm text-zinc-900 dark:text-zinc-100 pt-2 border-t border-zinc-200 dark:border-zinc-700">
                <span>Grand Total</span>
                <span className="text-brand-500 font-mono">₹{totalBill.toFixed(2)}</span>
              </div>
            </div>

            {/* Individual Breakdown List */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Friend Shares</h4>
              {members.map((m) => {
                const memberOwed = calculateMemberTotal(m.id);
                return (
                  <div key={m.id} className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 flex items-center justify-between border border-zinc-200 dark:border-zinc-700/50">
                    <div className="flex items-center space-x-3">
                      <span className="text-xl">{m.avatar}</span>
                      <div>
                        <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{m.name}</p>
                        <p className="text-[10px] text-zinc-400">
                          {m.paid ? 'Payment Settled' : 'Payment Awaiting'}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-mono font-black text-sm text-brand-500">₹{memberOwed.toFixed(2)}</p>
                      <button
                        onClick={() => togglePaidStatus(m.id)}
                        className={`text-[10px] font-bold underline ${m.paid ? 'text-emerald-500' : 'text-amber-500'}`}
                      >
                        {m.paid ? 'Mark Unpaid' : 'Mark Paid'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Payment QR Mock */}
            <div className="p-6 rounded-3xl bg-gradient-to-b from-zinc-900 to-zinc-950 text-white text-center space-y-4">
              <QrCode className="w-12 h-12 text-brand-400 mx-auto" />
              <div>
                <h4 className="font-bold text-sm">Scan QR to Settle Your Share</h4>
                <p className="text-[11px] text-zinc-400 mt-0.5">Supports UPI, Venmo, Apple Pay, & Cards</p>
              </div>
              <div className="inline-block p-3 rounded-2xl bg-white">
                {/* SVG Mock QR Code */}
                <svg className="w-32 h-32 text-zinc-900" viewBox="0 0 100 100" fill="currentColor">
                  <rect x="0" y="0" width="30" height="30" />
                  <rect x="5" y="5" width="20" height="20" fill="white" />
                  <rect x="10" y="10" width="10" height="10" />
                  
                  <rect x="70" y="0" width="30" height="30" />
                  <rect x="75" y="5" width="20" height="20" fill="white" />
                  <rect x="80" y="10" width="10" height="10" />

                  <rect x="0" y="70" width="30" height="30" />
                  <rect x="5" y="75" width="20" height="20" fill="white" />
                  <rect x="10" y="80" width="10" height="10" />

                  <rect x="40" y="40" width="20" height="20" />
                  <rect x="40" y="10" width="10" height="20" />
                  <rect x="70" y="40" width="20" height="10" />
                  <rect x="40" y="70" width="20" height="20" />
                  <rect x="70" y="80" width="20" height="10" />
                </svg>
              </div>
              <button
                onClick={() => alert('Group Order successfully placed! All members notified.')}
                className="w-full py-3.5 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-brand-500/30"
              >
                Place Final Group Checkout Order
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
