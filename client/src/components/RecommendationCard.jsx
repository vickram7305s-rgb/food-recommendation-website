import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, Flame, ChevronDown, ChevronUp, Sparkles, CheckCircle2, Bookmark, MapPin, Table } from 'lucide-react';
import BookingModal from './BookingModal';
import BookingConfirmationModal from './BookingConfirmationModal';

export default function RecommendationCard({ recommendation }) {
  const { food, match_score, match_breakdown, restaurant } = recommendation;
  const [showWhy, setShowWhy] = useState(true);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [completedBookingPass, setCompletedBookingPass] = useState(null);

  const restName = restaurant?.name || 'Spice Garden Fine Dine';
  const restDistance = restaurant?.distance_km || 2.1;
  const restRating = restaurant?.rating || 4.7;
  const availableTables = restaurant?.available_tables_count || 5;

  return (
    <div className="glass-card rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800 flex flex-col relative group shadow-xl hover:shadow-2xl transition-all">
      
      {/* Top Header Match Percentage Bar */}
      <div className="bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 px-5 py-2.5 text-white flex items-center justify-between shadow-md">
        <div className="flex items-center space-x-1.5">
          <Sparkles className="w-4 h-4 text-amber-200" />
          <span className="text-xs uppercase font-black tracking-wider">Mood Match</span>
        </div>
        <div className="flex items-center space-x-1 bg-black/30 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black">
          <span>{match_score}% MATCH</span>
        </div>
      </div>

      {/* Restaurant & Dish Image */}
      <div className="relative h-52 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        <img
          src={food.image_url}
          alt={food.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-extrabold flex items-center space-x-1 border border-white/20">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span>{restRating}</span>
        </div>

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
          <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md font-extrabold border border-white/20">
            📍 {restDistance} km away
          </span>
          <span className="px-3 py-1 rounded-full bg-emerald-500 font-extrabold shadow-md flex items-center space-x-1">
            <Table className="w-3 h-3" />
            <span>{availableTables} Tables Free</span>
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <span className="text-[10px] font-black uppercase text-orange-600 dark:text-orange-400 tracking-wider">
            🍛 {restName}
          </span>

          <h3 className="text-xl font-black text-zinc-900 dark:text-white line-clamp-1 mt-0.5">
            {food.name}
          </h3>

          <div className="flex items-center justify-between text-xs font-bold text-zinc-600 dark:text-zinc-400 mt-2">
            <span>{food.cuisine} • {food.category}</span>
            <span className="text-orange-600 dark:text-orange-400 font-black text-sm">{food.price_range}</span>
          </div>

          <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 mt-2">
            {food.description}
          </p>
        </div>

        {/* "Why This Matches You" Box */}
        <div className="p-3.5 rounded-2xl bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800/60 text-xs space-y-1.5">
          <div className="font-extrabold text-orange-700 dark:text-orange-300 flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Why this matches your mood:</span>
          </div>
          <p className="text-zinc-700 dark:text-zinc-300 font-medium leading-snug">
            "{match_breakdown?.reasons?.[0] || 'Comforting and flavorful food crafted to match your current emotional state.'}"
          </p>
        </div>

        {/* Action Buttons: View Restaurant & Book Table */}
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
          <Link
            to={restaurant ? `/restaurants/${restaurant.id}` : '/restaurants'}
            className="py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-center font-bold text-xs hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
          >
            View Restaurant
          </Link>

          <button
            onClick={() => setBookingOpen(true)}
            className="py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-black text-xs shadow-md hover:opacity-95 transition-all text-center"
          >
            Book Table
          </button>
        </div>
      </div>

      {/* Booking Modal */}
      {bookingOpen && (
        <BookingModal
          restaurant={restaurant || { id: 'default', name: restName, address: 'Indiranagar, Bengaluru', rating: restRating }}
          initialFood={food}
          onClose={() => setBookingOpen(false)}
          onBookingComplete={(newBooking) => {
            setBookingOpen(false);
            setCompletedBookingPass(newBooking);
          }}
        />
      )}

      {/* Booking Pass Modal */}
      {completedBookingPass && (
        <BookingConfirmationModal
          booking={completedBookingPass}
          onClose={() => setCompletedBookingPass(null)}
        />
      )}

    </div>
  );
}
