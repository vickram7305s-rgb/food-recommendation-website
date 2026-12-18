import React, { useState, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';
import { X, Calendar, Clock, Users, CheckCircle2, ArrowRight, ShieldCheck, Sparkles, CreditCard, DollarSign, Wallet, Percent, ShieldAlert } from 'lucide-react';
import InteractiveTableMap from './InteractiveTableMap';
import AITableConcierge from './AITableConcierge';
import { useAuth } from '../context/AuthContext';

export default function BookingModal({ restaurant, initialFood = null, onClose, onBookingComplete }) {
  const { user } = useAuth();
  const bodyRef = useRef(null);

  const today = new Date().toISOString().split('T')[0];
  const [step, setStep] = useState(1); // 1: Date/Time/Guests, 2: Table Selection, 3: Pre-order Dishes, 4: Contact Info, 5: Advance Payment
  const [bookingDate, setBookingDate] = useState(today);
  const [timeMode, setTimeMode] = useState('preset'); // 'preset' | 'custom'
  const [bookingTime, setBookingTime] = useState('08:00 PM');
  const [customTime24, setCustomTime24] = useState('20:00');
  const [customHour, setCustomHour] = useState('08');
  const [customMinute, setCustomMinute] = useState('00');
  const [customPeriod, setCustomPeriod] = useState('PM');
  const [durationMinutes, setDurationMinutes] = useState(60); // 60 | 90 | 120
  const [guests, setGuests] = useState(2);
  const [selectedTable, setSelectedTable] = useState(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [step]);

  const updateCustomTimeFromParts = (h, m, p) => {
    const formattedH = h.padStart(2, '0');
    const formattedM = m.padStart(2, '0');
    setCustomHour(formattedH);
    setCustomMinute(formattedM);
    setCustomPeriod(p);
    const newTime12 = `${formattedH}:${formattedM} ${p}`;
    setBookingTime(newTime12);

    let h24 = parseInt(h, 10);
    if (p === 'PM' && h24 < 12) h24 += 12;
    if (p === 'AM' && h24 === 12) h24 = 0;
    const hStr = h24 < 10 ? `0${h24}` : `${h24}`;
    setCustomTime24(`${hStr}:${formattedM}`);
  };

  const format24to12 = (time24Str) => {
    if (!time24Str) return '08:00 PM';
    const parts = time24Str.split(':');
    let hours = parseInt(parts[0], 10);
    const minutes = parts[1] || '00';
    const modifier = hours >= 12 ? 'PM' : 'AM';
    if (hours === 0) hours = 12;
    else if (hours > 12) hours -= 12;
    const hStr = hours < 10 ? `0${hours}` : `${hours}`;
    return `${hStr}:${minutes} ${modifier}`;
  };

  const calculateEndTimeStr = (startStr, durMins) => {
    if (!startStr) return '';
    const match = startStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
    if (!match) return '';
    let hours = parseInt(match[1], 10);
    const minutes = parseInt(match[2], 10);
    const modifier = match[3] ? match[3].toUpperCase() : null;
    if (modifier === 'PM' && hours < 12) hours += 12;
    if (modifier === 'AM' && hours === 12) hours = 0;
    const endTotalMins = (hours * 60 + minutes + parseInt(durMins, 10)) % 1440;
    let endH = Math.floor(endTotalMins / 60);
    const endM = endTotalMins % 60;
    const endMod = endH >= 12 ? 'PM' : 'AM';
    if (endH === 0) endH = 12;
    else if (endH > 12) endH -= 12;
    const hStr = endH < 10 ? `0${endH}` : `${endH}`;
    const mStr = endM < 10 ? `0${endM}` : `${endM}`;
    return `${hStr}:${mStr} ${endMod}`;
  };

  const calculatedEndTime = calculateEndTimeStr(bookingTime, durationMinutes);

  const [userName, setUserName] = useState(user?.name || '');
  const [userEmail, setUserEmail] = useState(user?.email || '');
  const [userPhone, setUserPhone] = useState('+91 98765 43210');
  const [specialRequests, setSpecialRequests] = useState('');

  // Dish Pre-Ordering State
  const [menuDishes, setMenuDishes] = useState([]);
  const [preOrderedDishes, setPreOrderedDishes] = useState(
    initialFood ? [{ food_id: initialFood.id, name: initialFood.name, price: 250, quantity: 1 }] : []
  );

  const defaultSpecialDishes = [
    { id: 'fd_def1', name: 'Truffle Mushroom Pasta', price_range: '$$$', price: 350, image_url: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281293?w=300' },
    { id: 'fd_def2', name: 'Artisan Woodfired Pizza', price_range: '$$', price: 280, image_url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300' },
    { id: 'fd_def3', name: 'Butter Chicken & Garlic Naan', price_range: '$$', price: 320, image_url: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300' },
    { id: 'fd_def4', name: 'Smoked Paneer Tikka Platter', price_range: '$$', price: 260, image_url: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300' },
    { id: 'fd_def5', name: 'Molten Chocolate Lava Cake', price_range: '$', price: 180, image_url: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=300' },
    { id: 'fd_def6', name: 'Craft Passionfruit Mocktail', price_range: '$', price: 150, image_url: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=300' }
  ];

  useEffect(() => {
    if (restaurant?.menu && Array.isArray(restaurant.menu) && restaurant.menu.length > 0) {
      setMenuDishes(restaurant.menu);
    }
    fetch('/api/foods')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          const foodsList = Array.isArray(data.data) ? data.data : (data.data?.foods || []);
          if (foodsList.length > 0) {
            const filtered = foodsList.filter(f => 
              (restaurant?.cuisine && f.cuisine?.toLowerCase().includes(restaurant.cuisine.toLowerCase())) || 
              f.restaurant_id === restaurant?.id
            );
            setMenuDishes(filtered.length > 0 ? filtered : foodsList.slice(0, 6));
          } else if (!restaurant?.menu) {
            setMenuDishes(defaultSpecialDishes);
          }
        }
      })
      .catch(err => {
        console.error('Error loading menu:', err);
        if (!restaurant?.menu) setMenuDishes(defaultSpecialDishes);
      });
  }, [restaurant]);

  const handleAddDish = (dish) => {
    setPreOrderedDishes(prev => {
      const existing = prev.find(d => d.food_id === dish.id);
      if (existing) {
        return prev.map(d => d.food_id === dish.id ? { ...d, quantity: d.quantity + 1 } : d);
      }
      return [...prev, { food_id: dish.id, name: dish.name, price: 250, quantity: 1 }];
    });
  };

  const handleRemoveDish = (foodId) => {
    setPreOrderedDishes(prev => {
      const existing = prev.find(d => d.food_id === foodId);
      if (existing && existing.quantity > 1) {
        return prev.map(d => d.food_id === foodId ? { ...d, quantity: d.quantity - 1 } : d);
      }
      return prev.filter(d => d.food_id !== foodId);
    });
  };

  // Advance Payment & Deposit state
  const [depositPct, setDepositPct] = useState(20); // 15 | 20 | 25 | 50 | 'fixed'
  const [paymentMethod, setPaymentMethod] = useState('UPI'); // 'UPI' | 'Card' | 'NetBanking' | 'Wallet'

  const avgMealCostPerPerson = restaurant?.avg_price_num || 300;
  const preOrderedDishesTotal = preOrderedDishes.reduce((sum, d) => sum + (d.price * d.quantity), 0);
  const tableChargeAmount = selectedTable ? (selectedTable.table_charge !== undefined ? selectedTable.table_charge : 100) : 100;
  const estimatedBill = (guests * avgMealCostPerPerson) + preOrderedDishesTotal + tableChargeAmount;
  const depositAmount = depositPct === 'fixed'
    ? guests * 200
    : Math.round((estimatedBill * Number(depositPct)) / 100);

  const balanceAtRestaurant = Math.max(0, estimatedBill - depositAmount);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  if (!restaurant) return null;

  const timeSlots = [
    '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM',
    '07:00 PM', '08:00 PM', '09:00 PM', '10:00 PM'
  ];

  const handleConfirmBooking = async () => {
    if (!selectedTable) {
      setError('Please select an available table from the seating layout.');
      return;
    }
    if (!userName || !userEmail || !userPhone) {
      setError('Please fill out your contact details (Name, Email, Phone).');
      return;
    }

    setSubmitting(true);
    setError(null);

    const generatedTxnId = `TXN_DEP_${Date.now().toString().slice(-6)}${Math.floor(100 + Math.random() * 900)}`;

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id || null,
          userName,
          userEmail,
          userPhone,
          restaurantId: restaurant.id,
          tableId: selectedTable.id,
          bookingDate,
          bookingTime,
          endTime: calculatedEndTime,
          durationMinutes,
          tableCharge: tableChargeAmount,
          guests: parseInt(guests),
          specialRequests,
          depositPercentage: depositPct === 'fixed' ? 0 : Number(depositPct),
          depositAmount,
          estimatedBillAmount: estimatedBill,
          paymentMethod,
          transactionId: generatedTxnId,
          preOrderedDishes
        })
      });

      const data = await res.json();
      if (data.success) {
        if (onBookingComplete) onBookingComplete(data.data);
      } else {
        setError(data.message || 'Booking failed. Please try again.');
      }
    } catch (err) {
      console.error('Error confirming booking:', err);
      setError('Network error while processing advance deposit. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const modalContent = (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl glass-card rounded-3xl overflow-hidden shadow-2xl border border-white/20 dark:border-zinc-800 h-[92vh] flex flex-col bg-white dark:bg-zinc-900">
        
        {/* Header - shrink-0 */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-orange-600 via-amber-500 to-rose-500 text-white flex justify-between items-center shadow-md shrink-0">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/20">
                Table Reservation & Advance Deposit
              </span>
              {initialFood && (
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-400 text-zinc-950">
                  Matched Dish: {initialFood.name}
                </span>
              )}
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight mt-1">{restaurant?.name}</h2>
            <p className="text-xs opacity-90">{restaurant?.address} • ⭐ {restaurant?.rating}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Step Indicator - shrink-0 */}
        <div className="px-5 py-3 bg-zinc-100 dark:bg-zinc-800/80 border-b border-zinc-200 dark:border-zinc-700 flex justify-between items-center text-[11px] sm:text-xs font-extrabold overflow-x-auto shrink-0">
          <div className={`flex items-center space-x-1 shrink-0 ${step >= 1 ? 'text-orange-600 dark:text-orange-400' : 'text-zinc-400'}`}>
            <span className="w-5 h-5 rounded-full bg-current text-white flex items-center justify-center text-[10px]">1</span>
            <span>Date & Time</span>
          </div>
          <div className="w-4 h-0.5 bg-zinc-300 dark:bg-zinc-700 shrink-0" />
          <div className={`flex items-center space-x-1 shrink-0 ${step >= 2 ? 'text-orange-600 dark:text-orange-400' : 'text-zinc-400'}`}>
            <span className="w-5 h-5 rounded-full bg-current text-white flex items-center justify-center text-[10px]">2</span>
            <span>Select Table</span>
          </div>
          <div className="w-4 h-0.5 bg-zinc-300 dark:bg-zinc-700 shrink-0" />
          <div className={`flex items-center space-x-1 shrink-0 ${step >= 3 ? 'text-orange-600 dark:text-orange-400' : 'text-zinc-400'}`}>
            <span className="w-5 h-5 rounded-full bg-current text-white flex items-center justify-center text-[10px]">3</span>
            <span>Pre-order Dishes</span>
          </div>
          <div className="w-4 h-0.5 bg-zinc-300 dark:bg-zinc-700 shrink-0" />
          <div className={`flex items-center space-x-1 shrink-0 ${step >= 4 ? 'text-orange-600 dark:text-orange-400' : 'text-zinc-400'}`}>
            <span className="w-5 h-5 rounded-full bg-current text-white flex items-center justify-center text-[10px]">4</span>
            <span>Guest Info</span>
          </div>
          <div className="w-4 h-0.5 bg-zinc-300 dark:bg-zinc-700 shrink-0" />
          <div className={`flex items-center space-x-1 shrink-0 ${step >= 5 ? 'text-orange-600 dark:text-orange-400' : 'text-zinc-400'}`}>
            <span className="w-5 h-5 rounded-full bg-current text-white flex items-center justify-center text-[10px]">5</span>
            <span>Advance Payment</span>
          </div>
        </div>

        {/* Body Content - Scrollable */}
        <div ref={bodyRef} className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-6">
          {error && (
            <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-600 text-sm font-semibold">
              ⚠️ {error}
            </div>
          )}

          {/* STEP 1: Date, Time & Guests */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-extrabold uppercase text-zinc-500 dark:text-zinc-400 mb-2">
                  Select Reservation Date
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3.5 top-3.5 w-5 h-5 text-zinc-400" />
                  <input
                    type="date"
                    min={today}
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm font-bold focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>

              {/* Slot Duration Selection */}
              <div>
                <label className="block text-xs font-extrabold uppercase text-zinc-500 dark:text-zinc-400 mb-2">
                  Table Booking Duration
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: '1 Hour (Standard)', value: 60 },
                    { label: '1.5 Hours', value: 90 },
                    { label: '2 Hours (Long Dining)', value: 120 }
                  ].map((dur) => (
                    <button
                      key={dur.value}
                      onClick={() => setDurationMinutes(dur.value)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all border ${
                        durationMinutes === dur.value
                          ? 'bg-amber-500 text-white border-amber-600 shadow-md'
                          : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-amber-400'
                      }`}
                    >
                      {dur.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Mode Selection: Presets vs Custom Time Input */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="block text-xs font-extrabold uppercase text-zinc-500 dark:text-zinc-400">
                    Select Start Time Slot
                  </label>
                  <div className="flex items-center space-x-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
                    <button
                      onClick={() => setTimeMode('preset')}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                        timeMode === 'preset' ? 'bg-orange-500 text-white shadow' : 'text-zinc-500'
                      }`}
                    >
                      Preset Slots
                    </button>
                    <button
                      onClick={() => setTimeMode('custom')}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                        timeMode === 'custom' ? 'bg-orange-500 text-white shadow' : 'text-zinc-500'
                      }`}
                    >
                      ⏰ Custom Time
                    </button>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-500/15 to-orange-500/15 border border-amber-500/30 flex justify-between items-center text-xs font-bold text-amber-800 dark:text-amber-300">
                  <span className="flex items-center space-x-1.5">
                    <Clock className="w-4 h-4 text-orange-500" />
                    <span>Selected Reservation Window:</span>
                  </span>
                  <span className="font-mono text-sm font-black text-orange-600 dark:text-orange-400">
                    {bookingTime} – {calculatedEndTime} ({durationMinutes} mins)
                  </span>
                </div>

                {timeMode === 'preset' ? (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {timeSlots.map((slot) => {
                      const slotEnd = calculateEndTimeStr(slot, durationMinutes);
                      return (
                        <button
                          key={slot}
                          onClick={() => setBookingTime(slot)}
                          className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all border text-center ${
                            bookingTime === slot
                              ? 'bg-orange-500 text-white border-orange-600 shadow-md shadow-orange-500/20'
                              : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-orange-500'
                          }`}
                        >
                          <span className="block font-black text-sm">{slot}</span>
                          <span className="block text-[10px] opacity-80">to {slotEnd}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 space-y-4">
                    
                    {/* Interactive 12-Hour Selector Bar */}
                    <div className="space-y-2">
                      <label className="block text-xs font-black uppercase text-zinc-600 dark:text-zinc-400">
                        Pick Custom Time (Hour : Minute AM/PM)
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {/* Hour Dropdown */}
                        <div>
                          <span className="text-[10px] font-bold text-zinc-500 block mb-1">Hour</span>
                          <select
                            value={customHour}
                            onChange={(e) => updateCustomTimeFromParts(e.target.value, customMinute, customPeriod)}
                            className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm font-mono font-black text-zinc-900 dark:text-white"
                          >
                            {['01','02','03','04','05','06','07','08','09','10','11','12'].map((h) => (
                              <option key={h} value={h}>{h} Hour</option>
                            ))}
                          </select>
                        </div>

                        {/* Minute Dropdown */}
                        <div>
                          <span className="text-[10px] font-bold text-zinc-500 block mb-1">Minute</span>
                          <select
                            value={customMinute}
                            onChange={(e) => updateCustomTimeFromParts(customHour, e.target.value, customPeriod)}
                            className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm font-mono font-black text-zinc-900 dark:text-white"
                          >
                            {['00','15','30','45'].map((m) => (
                              <option key={m} value={m}>{m} Mins</option>
                            ))}
                          </select>
                        </div>

                        {/* AM/PM Switcher */}
                        <div>
                          <span className="text-[10px] font-bold text-zinc-500 block mb-1">Period</span>
                          <div className="grid grid-cols-2 gap-1 p-0.5 rounded-xl bg-zinc-200 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700">
                            {['AM','PM'].map((p) => (
                              <button
                                key={p}
                                onClick={() => updateCustomTimeFromParts(customHour, customMinute, p)}
                                className={`py-1.5 rounded-lg text-xs font-black transition-all ${
                                  customPeriod === p
                                    ? 'bg-orange-500 text-white shadow'
                                    : 'text-zinc-600 dark:text-zinc-400'
                                }`}
                              >
                                {p}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Side by side start & auto end summary */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 flex justify-between items-center">
                        <span className="text-xs font-bold text-zinc-500">Custom Start Time:</span>
                        <span className="font-mono text-sm font-black text-orange-600 dark:text-orange-400">{bookingTime}</span>
                      </div>

                      <div className="p-3 rounded-xl bg-orange-500/10 border border-orange-500/30 flex justify-between items-center">
                        <span className="text-xs font-bold text-orange-600 dark:text-orange-400">Auto End Time ({durationMinutes} mins):</span>
                        <span className="font-mono text-sm font-black text-orange-600 dark:text-orange-400">{calculatedEndTime}</span>
                      </div>
                    </div>

                    {/* Popular Custom Dining Time Chips */}
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-extrabold uppercase text-zinc-500 block">Popular Custom Dining Slots</span>
                      <div className="flex flex-wrap gap-2">
                        {[
                          { h: '01', m: '15', p: 'PM' },
                          { h: '07', m: '15', p: 'PM' },
                          { h: '08', m: '15', p: 'PM' },
                          { h: '08', m: '30', p: 'PM' },
                          { h: '09', m: '15', p: 'PM' }
                        ].map((chip) => (
                          <button
                            key={`${chip.h}:${chip.m} ${chip.p}`}
                            onClick={() => updateCustomTimeFromParts(chip.h, chip.m, chip.p)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                              bookingTime === `${chip.h}:${chip.m} ${chip.p}`
                                ? 'bg-orange-500 text-white border-orange-600 shadow-sm'
                                : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-orange-400'
                            }`}
                          >
                            {chip.h}:{chip.m} {chip.p}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Confirmed Slot: {bookingTime} to {calculatedEndTime}</span>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-zinc-500 dark:text-zinc-400 mb-2">
                  Number of Guests
                </label>
                <div className="flex items-center space-x-3">
                  {[1, 2, 3, 4, 5, 6, 8].map((num) => (
                    <button
                      key={num}
                      onClick={() => setGuests(num)}
                      className={`w-11 h-11 rounded-xl text-sm font-black transition-all border ${
                        guests === num
                          ? 'bg-orange-500 text-white border-orange-600 shadow-md'
                          : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-lg shadow-orange-500/30 flex items-center space-x-2"
                >
                  <span>Proceed to Seating Map</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Interactive Table Selection */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex justify-between items-center text-xs font-bold text-amber-800 dark:text-amber-300">
                <span>📅 Reservation Date: <strong>{bookingDate}</strong></span>
                <span>⏱️ Time Slot: <strong>{bookingTime} – {calculatedEndTime}</strong> ({durationMinutes} mins)</span>
              </div>

              {/* AI Table Concierge */}
              <AITableConcierge
                onSelectRecommendedTable={(tbl) => {
                  setSelectedTable(tbl);
                  setError(null);
                }}
              />

              <InteractiveTableMap
                restaurantId={restaurant.id}
                selectedDate={bookingDate}
                selectedTime={bookingTime}
                selectedEndTime={calculatedEndTime}
                selectedDuration={durationMinutes}
                guestCount={guests}
                selectedTableId={selectedTable?.id}
                onSelectTable={(tbl) => {
                  setSelectedTable(tbl);
                  setError(null);
                }}
              />

              {selectedTable && (
                <div className="p-4 rounded-2xl bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 flex justify-between items-center">
                  <div>
                    <span className="text-xs font-extrabold uppercase text-orange-600 dark:text-orange-400">Selected Table</span>
                    <h4 className="text-lg font-black text-zinc-900 dark:text-white">
                      {selectedTable.table_number} ({selectedTable.location_zone})
                    </h4>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                      Capacity: {selectedTable.capacity} guests • Table Charge: <strong className="text-emerald-600 dark:text-emerald-400 font-mono">₹{selectedTable.table_charge !== undefined ? selectedTable.table_charge : 100}</strong>
                    </p>
                  </div>
                  <button
                    onClick={() => setStep(3)}
                    className="px-5 py-2.5 rounded-xl bg-orange-500 text-white font-bold text-sm shadow-md"
                  >
                    Confirm Table & Continue
                  </button>
                </div>
              )}

              <div className="flex justify-between pt-2 border-t border-zinc-200 dark:border-zinc-800">
                <button
                  onClick={() => setStep(1)}
                  className="px-5 py-2.5 rounded-xl bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold text-sm"
                >
                  Back
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Pre-order Dishes (Optional) */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-orange-500/10 border border-orange-500/30 flex justify-between items-center">
                <div>
                  <h4 className="text-sm font-black text-zinc-900 dark:text-white">Pre-Order Dishes for Table (Optional)</h4>
                  <p className="text-xs text-zinc-500">Your dishes will be freshly cooked and ready when your party arrives!</p>
                </div>
                {preOrderedDishesTotal > 0 && (
                  <span className="px-3 py-1 rounded-full bg-orange-500 text-white font-mono font-bold text-xs">
                    Dishes Total: ₹{preOrderedDishesTotal}
                  </span>
                )}
              </div>

              {/* Menu Dishes Selection Grid */}
              <div className="space-y-3">
                <label className="block text-xs font-extrabold uppercase text-zinc-500 dark:text-zinc-400">
                  Restaurant Chef Specials
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(menuDishes.length > 0 ? menuDishes : defaultSpecialDishes).map((dish) => {
                    const ordered = preOrderedDishes.find(d => d.food_id === dish.id);
                    const qty = ordered ? ordered.quantity : 0;

                    return (
                      <div
                        key={dish.id}
                        className={`p-3 rounded-2xl border transition-all flex items-center justify-between ${
                          qty > 0
                            ? 'bg-orange-50 dark:bg-zinc-800 border-orange-400'
                            : 'bg-zinc-50 dark:bg-zinc-800/60 border-zinc-200 dark:border-zinc-700'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <img src={dish.image_url} alt={dish.name} className="w-12 h-12 rounded-xl object-cover" />
                          <div>
                            <h5 className="text-xs font-bold text-zinc-900 dark:text-white line-clamp-1">{dish.name}</h5>
                            <span className="text-xs font-black text-orange-600 dark:text-orange-400">₹{dish.price_range === '$$$' ? 350 : 250}</span>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2">
                          {qty > 0 ? (
                            <>
                              <button
                                onClick={() => handleRemoveDish(dish.id)}
                                className="w-7 h-7 rounded-lg bg-zinc-200 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 font-black text-xs"
                              >
                                -
                              </button>
                              <span className="text-xs font-bold w-4 text-center">{qty}</span>
                              <button
                                onClick={() => handleAddDish({ ...dish, price_num: dish.price_range === '$$$' ? 350 : 250 })}
                                className="w-7 h-7 rounded-lg bg-orange-500 text-white font-black text-xs"
                              >
                                +
                              </button>
                            </>
                          ) : (
                            <button
                              onClick={() => handleAddDish({ ...dish, price_num: dish.price_range === '$$$' ? 350 : 250 })}
                              className="px-3 py-1.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold shadow"
                            >
                              + Add
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Selected Dishes Summary List */}
              {preOrderedDishes.length > 0 && (
                <div className="p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 space-y-2">
                  <h5 className="text-xs font-black uppercase text-zinc-500">Your Selected Pre-Orders</h5>
                  <div className="space-y-1">
                    {preOrderedDishes.map((d) => (
                      <div key={d.food_id} className="flex justify-between text-xs font-bold text-zinc-800 dark:text-zinc-200">
                        <span>{d.quantity}x {d.name}</span>
                        <span className="text-orange-600">₹{d.price * d.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-between items-center pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <button
                  onClick={() => setStep(2)}
                  className="px-5 py-2.5 rounded-xl bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold text-sm"
                >
                  Back
                </button>

                <button
                  onClick={() => setStep(4)}
                  className="px-8 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-md flex items-center space-x-2"
                >
                  <span>Proceed to Guest Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Guest Details */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold uppercase text-zinc-500 dark:text-zinc-400 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold uppercase text-zinc-500 dark:text-zinc-400 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-zinc-500 dark:text-zinc-400 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase text-zinc-500 dark:text-zinc-400 mb-1">Special Requests (Optional)</label>
                <textarea
                  rows={2}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Anniversary celebration, high chair needed, quiet corner..."
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm font-bold"
                />
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <button
                  onClick={() => setStep(3)}
                  className="px-5 py-2.5 rounded-xl bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold text-sm"
                >
                  Back
                </button>

                <button
                  onClick={() => {
                    if (!userName || !userEmail || !userPhone) {
                      setError('Please enter your full name, email, and phone number.');
                      return;
                    }
                    setError(null);
                    setStep(5);
                  }}
                  className="px-8 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-sm shadow-xl shadow-orange-500/30 flex items-center space-x-2"
                >
                  <span>Proceed to Advance Deposit</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: Advance Deposit Payment */}
          {step === 5 && (
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2">
                <div className="flex items-center space-x-2 text-amber-700 dark:text-amber-300 font-bold text-xs uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>Table Reservation Guarantee Deposit</span>
                </div>
                <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  To prevent no-shows, a small advance deposit is required to hold your table. <strong>100% of this deposit will be credited and deducted from your final restaurant dining bill!</strong>
                </p>
              </div>

              {/* Deposit Percentage Option */}
              <div className="space-y-2">
                <label className="block text-xs font-black uppercase text-zinc-600 dark:text-zinc-400">
                  Select Advance Deposit Rate
                </label>
                <div className="grid grid-cols-4 gap-2.5">
                  {[
                    { label: '15% Advance', value: 15 },
                    { label: '20% Standard', value: 20 },
                    { label: '25% VIP Table', value: 25 },
                    { label: 'Fixed ₹200/head', value: 'fixed' }
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setDepositPct(opt.value)}
                      className={`p-3 rounded-2xl text-xs font-bold text-center border transition-all ${
                        depositPct === opt.value
                          ? 'bg-amber-500 text-white border-amber-600 shadow-lg shadow-amber-500/25'
                          : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-amber-400'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Payment Method Selector */}
              <div className="space-y-2">
                <label className="block text-xs font-black uppercase text-zinc-600 dark:text-zinc-400">
                  Payment Method
                </label>
                <div className="grid grid-cols-4 gap-2.5">
                  {[
                    { id: 'UPI', label: 'UPI / GPay', icon: '📱' },
                    { id: 'Card', label: 'Card', icon: '💳' },
                    { id: 'NetBanking', label: 'NetBank', icon: '🏦' },
                    { id: 'Wallet', label: 'M2F Wallet', icon: '👛' }
                  ].map((pm) => (
                    <button
                      key={pm.id}
                      onClick={() => setPaymentMethod(pm.id)}
                      className={`p-3 rounded-2xl text-xs font-bold text-center border transition-all flex flex-col items-center gap-1 ${
                        paymentMethod === pm.id
                          ? 'bg-brand-500 text-white border-brand-600 shadow-md shadow-brand-500/25'
                          : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700'
                      }`}
                    >
                      <span className="text-base">{pm.icon}</span>
                      <span>{pm.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Advance Calculation Box */}
              <div className="p-5 rounded-2xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 space-y-3">
                <h4 className="text-xs font-black uppercase text-orange-600 dark:text-orange-400 tracking-wider">Payment Breakdown</h4>
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                    <span>Estimated Meal Bill ({guests} guests @ ₹{avgMealCostPerPerson}/head)</span>
                    <span className="font-bold">₹{(guests * avgMealCostPerPerson).toFixed(2)}</span>
                  </div>
                  {preOrderedDishesTotal > 0 && (
                    <div className="flex justify-between text-orange-600 dark:text-orange-400 font-bold">
                      <span>Pre-Ordered Dishes ({preOrderedDishes.length} items)</span>
                      <span>+₹{preOrderedDishesTotal.toFixed(2)}</span>
                    </div>
                  )}
                  {selectedTable && (
                    <div className="flex justify-between text-amber-600 dark:text-amber-400 font-bold">
                      <span>Table Booking Charge ({selectedTable.table_number})</span>
                      <span>+₹{tableChargeAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold pt-1 border-t border-zinc-200 dark:border-zinc-700">
                    <span>Advance Deposit Due Now ({depositPct === 'fixed' ? 'Fixed' : `${depositPct}%`})</span>
                    <span>₹{depositAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-zinc-500 text-[11px]">
                    <span>Remaining Balance Owed at Restaurant</span>
                    <span>₹{balanceAtRestaurant.toFixed(2)}</span>
                  </div>
                  <div className="pt-2 border-t border-zinc-200 dark:border-zinc-700 flex justify-between font-black text-sm text-zinc-900 dark:text-white">
                    <span>Total Advance Charged Today</span>
                    <span className="text-amber-500 font-mono text-base">₹{depositAmount.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <button
                  onClick={() => setStep(4)}
                  className="px-5 py-2.5 rounded-xl bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold text-sm"
                >
                  Back
                </button>

                <button
                  disabled={submitting}
                  onClick={handleConfirmBooking}
                  className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 text-white font-black text-sm shadow-xl shadow-orange-500/30 hover:opacity-95 transition-all flex items-center space-x-2"
                >
                  {submitting ? (
                    <span>Processing Deposit Payment...</span>
                  ) : (
                    <>
                      <ShieldCheck className="w-5 h-5" />
                      <span>Pay ₹{depositAmount.toFixed(2)} & Confirm Table</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );

  return ReactDOM.createPortal(modalContent, document.body);
}
