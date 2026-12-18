import React from 'react';
import ReactDOM from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Calendar, Clock, MapPin, Users, Download, Home, ArrowRight, Sparkles, ShieldCheck, Receipt, Navigation } from 'lucide-react';

export default function BookingConfirmationModal({ booking, onClose, onOpenRouteMap }) {
  const navigate = useNavigate();

  if (!booking) return null;

  // Generate SVG QR Code pattern
  const qrSvg = (
    <svg viewBox="0 0 100 100" className="w-32 h-32 mx-auto bg-white p-2 rounded-xl shadow-inner border border-zinc-200">
      <rect width="100" height="100" fill="white" />
      {/* Position Detection Patterns */}
      <rect x="5" y="5" width="25" height="25" fill="black" />
      <rect x="9" y="9" width="17" height="17" fill="white" />
      <rect x="13" y="13" width="9" height="9" fill="black" />

      <rect x="70" y="5" width="25" height="25" fill="black" />
      <rect x="74" y="9" width="17" height="17" fill="white" />
      <rect x="78" y="13" width="9" height="9" fill="black" />

      <rect x="5" y="70" width="25" height="25" fill="black" />
      <rect x="9" y="74" width="17" height="17" fill="white" />
      <rect x="13" y="78" width="9" height="9" fill="black" />

      {/* Decorative Data Modules */}
      <rect x="35" y="10" width="8" height="8" fill="black" />
      <rect x="45" y="18" width="8" height="8" fill="black" />
      <rect x="55" y="10" width="8" height="8" fill="black" />
      <rect x="38" y="35" width="8" height="8" fill="black" />
      <rect x="50" y="45" width="8" height="8" fill="black" />
      <rect x="70" y="38" width="8" height="8" fill="black" />
      <rect x="80" y="50" width="8" height="8" fill="black" />
      <rect x="35" y="70" width="8" height="8" fill="black" />
      <rect x="48" y="78" width="8" height="8" fill="black" />
      <rect x="62" y="70" width="8" height="8" fill="black" />
      <rect x="75" y="75" width="8" height="8" fill="black" />
      <rect x="15" y="45" width="8" height="8" fill="black" />
    </svg>
  );

  const handleDownload = () => {
    alert(`Downloading Official Advance Payment Receipt & Pass ${booking.booking_code}...`);
  };

  const modalContent = (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl glass-card rounded-3xl overflow-hidden shadow-2xl border border-white/20 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-center p-6 md:p-8 space-y-6 max-h-[92vh] overflow-y-auto">
        
        {/* Top Success Badge */}
        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 text-white flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/30 animate-bounce">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div>
          <span className="text-xs font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            Booking & Deposit Verified
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-zinc-900 dark:text-white mt-2">
            🎉 Table Booked Successfully!
          </h2>
          <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mt-1">
            Your table is guaranteed. Present this digital check-in pass at the host desk.
          </p>
        </div>

        {/* QR Code Pass Box */}
        <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 space-y-4 shadow-sm">
          {qrSvg}

          <div className="text-center">
            <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">Booking ID</span>
            <p className="text-xl font-black tracking-wider font-mono text-orange-600 dark:text-orange-400">
              {booking.booking_code}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-zinc-200 dark:border-zinc-700 text-left text-xs font-extrabold">
            <div>
              <span className="text-zinc-400 font-semibold block text-[10px] uppercase">Restaurant</span>
              <span className="text-zinc-900 dark:text-white font-black">{booking.restaurant_name}</span>
            </div>
            <div>
              <span className="text-zinc-400 font-semibold block text-[10px] uppercase">Table & Zone</span>
              <span className="text-zinc-900 dark:text-white font-black">{booking.table_number} ({booking.table_zone})</span>
            </div>
            <div>
              <span className="text-zinc-400 font-semibold block text-[10px] uppercase">Date & Time</span>
              <span className="text-zinc-900 dark:text-white font-black">{booking.booking_date} • {booking.booking_time}</span>
            </div>
            <div>
              <span className="text-zinc-400 font-semibold block text-[10px] uppercase">Guests</span>
              <span className="text-zinc-900 dark:text-white font-black">{booking.guests} People</span>
            </div>
          </div>
        </div>

        {/* Advance Deposit Receipt Summary */}
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-left space-y-2 text-xs">
          <div className="flex items-center justify-between font-black text-emerald-700 dark:text-emerald-400">
            <span className="flex items-center gap-1.5 uppercase text-[11px] tracking-wider">
              <Receipt className="w-4 h-4" />
              <span>Advance Payment Receipt</span>
            </span>
            <span className="font-mono text-sm">₹{booking.deposit_amount ? booking.deposit_amount.toFixed(2) : '0.00'} PAID</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px] text-zinc-600 dark:text-zinc-400 pt-1 border-t border-emerald-500/20">
            <div>Method: <strong className="text-zinc-900 dark:text-zinc-200">{booking.payment_method || 'UPI'}</strong></div>
            <div>Txn ID: <strong className="font-mono text-zinc-900 dark:text-zinc-200">{booking.payment_transaction_id || 'TXN_VERIFIED'}</strong></div>
          </div>
          <p className="text-[10px] text-emerald-800 dark:text-emerald-300 font-semibold pt-1">
            ✓ 100% of this deposit (₹{booking.deposit_amount || 0}) will be credited and deducted from your final dining bill.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          {onOpenRouteMap ? (
            <button
              onClick={onOpenRouteMap}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-extrabold text-sm shadow-lg shadow-orange-500/30 flex items-center justify-center space-x-2"
            >
              <Navigation className="w-4 h-4" />
              <span>Track Location & Route Map</span>
            </button>
          ) : (
            <button
              onClick={() => {
                onClose();
                navigate('/my-bookings');
              }}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-lg shadow-orange-500/30 flex items-center justify-center space-x-2"
            >
              <span>View My Bookings</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={handleDownload}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 font-bold text-sm flex items-center justify-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Download Pass & Receipt</span>
          </button>
        </div>

      </div>
    </div>
  );

  return ReactDOM.createPortal(modalContent, document.body);
}
