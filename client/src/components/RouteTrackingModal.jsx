import React from 'react';
import ReactDOM from 'react-dom';
import { X, Navigation, MapPin, Compass, ExternalLink, Phone, ShieldCheck } from 'lucide-react';
import RouteDirectionsMap from './RouteDirectionsMap';

export default function RouteTrackingModal({ booking, onClose }) {
  if (!booking) return null;

  const restaurantObj = {
    name: booking.restaurant_name || 'Restaurant',
    address: booking.restaurant_address || 'Church Street, Bengaluru',
    latitude: booking.restaurant_lat || 12.9716,
    longitude: booking.restaurant_lng || 77.5946
  };

  const modalContent = (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl glass-card rounded-3xl overflow-hidden shadow-2xl border border-white/20 dark:border-zinc-800 h-[90vh] flex flex-col bg-white dark:bg-zinc-900">
        
        {/* Modal Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-orange-600 via-amber-500 to-rose-500 text-white flex justify-between items-center shadow-md shrink-0">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/20 flex items-center space-x-1">
                <Compass className="w-3.5 h-3.5" />
                <span>Live Route GPS Navigation</span>
              </span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-400 text-zinc-950">
                Booking ID: {booking.booking_code}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight mt-1">
              Destination: {booking.restaurant_name}
            </h2>
            <p className="text-xs opacity-90 flex items-center space-x-1 mt-0.5">
              <MapPin className="w-3.5 h-3.5" />
              <span>{booking.restaurant_address}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Modal Body - Scrollable */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* Reservation Window Banner */}
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex justify-between items-center text-xs font-bold text-amber-800 dark:text-amber-300">
            <div>
              <span className="block text-[10px] text-zinc-400 uppercase">Confirmed Reserved Slot:</span>
              <span className="text-sm font-black text-orange-600 dark:text-orange-400">
                {booking.booking_date} • {booking.booking_time} ({booking.table_number || 'Reserved Table'})
              </span>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-black">
              100% Deposit Confirmed
            </span>
          </div>

          {/* Interactive Source-to-Destination Route Map Component */}
          <RouteDirectionsMap restaurant={restaurantObj} />

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-zinc-100 dark:bg-zinc-800 border-t border-zinc-200 dark:border-zinc-700 flex justify-between items-center shrink-0">
          <a
            href={`tel:+919876543210`}
            className="px-4 py-2 rounded-xl bg-zinc-200 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 font-bold text-xs flex items-center space-x-1.5"
          >
            <Phone className="w-4 h-4 text-orange-500" />
            <span>Call Restaurant Host</span>
          </a>

          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-md"
          >
            Close Map
          </button>
        </div>

      </div>
    </div>
  );
  return ReactDOM.createPortal(modalContent, document.body);
}
