import React, { useState, useEffect } from 'react';
import { Users, Sparkles, CheckCircle2, AlertCircle, Info, MapPin } from 'lucide-react';

export default function InteractiveTableMap({
  restaurantId,
  selectedDate,
  selectedTime,
  selectedEndTime,
  selectedDuration = 60,
  guestCount = 2,
  userMood = 'relaxed',
  onSelectTable,
  selectedTableId
}) {
  const [tables, setTables] = useState([]);
  const [smartRec, setSmartRec] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!restaurantId) return;

    setLoading(true);
    const params = new URLSearchParams({
      date: selectedDate || '',
      time: selectedTime || '',
      endTime: selectedEndTime || '',
      durationMinutes: (selectedDuration || 60).toString(),
      guests: guestCount.toString(),
      mood: userMood || ''
    });

    fetch(`/api/bookings/tables/restaurant/${restaurantId}?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setTables(data.data || []);
          setSmartRec(data.smart_recommendation || null);

          // Auto-select smart recommended table if no table selected yet
          if (!selectedTableId && data.smart_recommendation?.table_id) {
            const recTbl = data.data.find(t => t.id === data.smart_recommendation.table_id);
            if (recTbl) onSelectTable(recTbl);
          }
        } else {
          setError(data.message || 'Failed to load table layout');
        }
      })
      .catch((err) => {
        console.error('Error loading tables:', err);
        setError('Network error loading restaurant seating layout.');
      })
      .finally(() => setLoading(false));
  }, [restaurantId, selectedDate, selectedTime, selectedEndTime, selectedDuration, guestCount, userMood]);

  const getStatusBadge = (status, isSelected) => {
    if (isSelected) {
      return { bg: 'bg-amber-500 text-white border-amber-600 ring-4 ring-amber-400/30', label: '🟡 Selected' };
    }
    switch (status) {
      case 'Available':
        return { bg: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/30 hover:bg-emerald-500/20 cursor-pointer', label: '🟢 Available' };
      case 'Booked':
        return { bg: 'bg-rose-500/10 text-rose-500 border-rose-500/20 cursor-not-allowed opacity-60', label: '🔴 Booked' };
      default:
        return { bg: 'bg-zinc-500/10 text-zinc-500 border-zinc-500/20 cursor-not-allowed', label: '⚫ Unavailable' };
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center glass-card rounded-2xl animate-pulse">
        <div className="w-12 h-12 rounded-full border-4 border-orange-500 border-t-transparent animate-spin mx-auto mb-4" />
        <p className="text-zinc-600 dark:text-zinc-400 font-semibold">Loading restaurant seating layout...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/40 rounded-2xl text-red-600 text-center">
        <AlertCircle className="w-8 h-8 mx-auto mb-2" />
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Smart Table Recommendation Banner */}
      {smartRec && smartRec.table_id && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-rose-500/15 border border-amber-500/30 flex items-start space-x-3 shadow-sm">
          <div className="p-2.5 rounded-xl bg-amber-500 text-white font-bold shadow-md shadow-amber-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-amber-700 dark:text-amber-300 uppercase tracking-wider">
              Smart AI Table Recommendation
            </h4>
            <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 mt-0.5">
              {smartRec.reason}
            </p>
          </div>
        </div>
      )}

      {/* Legend Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-zinc-100 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 text-xs font-bold">
        <div className="flex items-center space-x-4">
          <span className="flex items-center space-x-1.5 text-emerald-600 dark:text-emerald-400">
            <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block animate-pulse" />
            <span>Available</span>
          </span>
          <span className="flex items-center space-x-1.5 text-rose-500">
            <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
            <span>Booked</span>
          </span>
          <span className="flex items-center space-x-1.5 text-amber-500">
            <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
            <span>Your Selection</span>
          </span>
        </div>
        <div className="text-zinc-500 dark:text-zinc-400 font-medium">
          Click any available table to select
        </div>
      </div>

      {/* Seating Map Canvas */}
      <div className="relative w-full rounded-3xl bg-zinc-950 p-6 md:p-8 border border-zinc-800 shadow-2xl overflow-hidden min-h-[420px] flex flex-col justify-between">
        
        {/* Background Grid Accent */}
        <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />

        {/* TOP ZONE: Entrance & Window Side */}
        <div className="relative z-10 flex justify-between items-center pb-4 border-b border-zinc-800">
          <div className="px-4 py-1.5 rounded-full bg-zinc-800/90 text-zinc-300 text-xs font-bold tracking-wider uppercase flex items-center space-x-2 border border-zinc-700">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span>ENTRANCE & RECEPTION</span>
          </div>
          <div className="px-4 py-1.5 rounded-full bg-sky-950/80 text-sky-300 text-xs font-bold tracking-wider uppercase border border-sky-800/60">
            🪟 WINDOW SEATING (City View)
          </div>
        </div>

        {/* MIDDLE FLOOR: Visual Table Grid */}
        <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 my-8">
          {tables.map((table) => {
            const isSelected = selectedTableId === table.id;
            const badge = getStatusBadge(table.status, isSelected);
            const isSmartRec = smartRec && smartRec.table_id === table.id;
            const tableFee = table.table_charge !== undefined ? table.table_charge : 100;

            return (
              <button
                key={table.id}
                disabled={table.status === 'Booked'}
                onClick={() => onSelectTable(table)}
                className={`relative group p-4 rounded-2xl border-2 transition-all text-left flex flex-col justify-between min-h-[110px] ${badge.bg} ${
                  isSmartRec ? 'ring-2 ring-amber-400' : ''
                }`}
              >
                {/* Smart Badge Tag */}
                {isSmartRec && (
                  <span className="absolute -top-2.5 right-2 px-2 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-black uppercase tracking-wider shadow-md">
                    AI Pick
                  </span>
                )}

                <div>
                  <div className="flex justify-between items-center">
                    <span className="text-base font-black tracking-tight">{table.table_number}</span>
                    <span className="text-xs font-extrabold uppercase px-2 py-0.5 rounded-md bg-black/20">
                      {table.location_zone}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs mt-2 font-medium opacity-90">
                    <span className="flex items-center space-x-1">
                      <Users className="w-3.5 h-3.5" />
                      <span>Cap: {table.capacity}</span>
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-600 dark:text-amber-400 font-extrabold text-[11px]">
                      ₹{tableFee} Fee
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex flex-col pt-2 border-t border-current/10">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>{badge.label}</span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-white" />}
                  </div>
                  {table.status === 'Booked' && table.booked_slot && (
                    <span className="text-[10px] font-mono text-rose-500 mt-1">
                      Occupied: {table.booked_slot}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* BOTTOM ZONE: Bar Counter & Outdoor Terrace */}
        <div className="relative z-10 flex flex-wrap justify-between items-center pt-4 border-t border-zinc-800">
          <div className="px-4 py-1.5 rounded-full bg-amber-950/80 text-amber-300 text-xs font-bold tracking-wider uppercase border border-amber-800/60">
            🍸 COCKTAIL BAR & COUNTER
          </div>
          <div className="px-4 py-1.5 rounded-full bg-emerald-950/80 text-emerald-300 text-xs font-bold tracking-wider uppercase border border-emerald-800/60">
            🌿 OUTDOOR GARDEN TERRACE
          </div>
        </div>
      </div>
    </div>
  );
}
