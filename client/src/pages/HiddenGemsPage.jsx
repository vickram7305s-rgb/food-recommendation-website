import React, { useState } from 'react';
import { Gem, MapPin, Star, Sparkles, Heart, Table, ArrowRight, ShieldCheck, Bookmark } from 'lucide-react';
import BookingModal from '../components/BookingModal';
import BookingConfirmationModal from '../components/BookingConfirmationModal';

export default function HiddenGemsPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedGem, setSelectedGem] = useState(null);
  const [completedBooking, setCompletedBooking] = useState(null);

  const gems = [
    {
      id: 'g1',
      name: "Grandma's Claypot Secret Bistro",
      cuisine: 'Traditional South Indian Heritage',
      rating: 4.9,
      distance_km: 1.4,
      price_range: '₹150–₹300',
      avg_price_num: 200,
      address: '14 Secret Alley, Heritage Lane',
      image_url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
      story: 'Family-run spot for 42 years. Uses authentic wood-fired clay pots and hand-ground spices.',
      specialtyDish: 'Claypot Slow-Cooked Chicken Curry & Coin Parotta'
    },
    {
      id: 'g2',
      name: 'The Hidden Truffle Nook',
      cuisine: 'Artisan European Bistro',
      rating: 4.8,
      distance_km: 2.1,
      price_range: '₹400–₹800',
      avg_price_num: 500,
      address: '7 Basement Courtyard, Rosewood St',
      image_url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
      story: 'Hidden behind a vintage bookshelf entrance. Famous for hand-rolled truffle pastas.',
      specialtyDish: 'Wild Mushroom Truffle Tagliatelle'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-bold uppercase tracking-wider">
          <Gem className="w-4 h-4" />
          <span>Undiscovered Culinary Spots</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-zinc-100">
          Secret Hidden Gem Restaurant Radar
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
          Discover authentic family-run bistros, secret alleyway food spots, and legendary local heritage recipes near you.
        </p>
      </div>

      {/* Gems List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {gems.map((gem) => (
          <div key={gem.id} className="glass-card rounded-3xl overflow-hidden border border-purple-500/20 p-6 space-y-5 shadow-xl hover:shadow-2xl transition-all">
            
            <div className="relative h-52 rounded-2xl overflow-hidden">
              <img src={gem.image_url} alt={gem.name} className="w-full h-full object-cover" />
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-purple-600 text-white text-[10px] font-black uppercase tracking-wider">
                💎 Secret Gem
              </div>
              <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-amber-400 text-xs font-bold flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400" /> {gem.rating}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <h3 className="font-black text-xl text-zinc-900 dark:text-white">{gem.name}</h3>
                <span className="text-xs font-bold text-emerald-500">{gem.price_range}</span>
              </div>
              <p className="text-xs text-purple-600 dark:text-purple-400 font-bold">{gem.cuisine} • {gem.distance_km} km away</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-purple-500 shrink-0" /> {gem.address}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20 space-y-1 text-xs text-purple-900 dark:text-purple-200">
              <p className="font-bold flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-purple-500" /> Local Story:
              </p>
              <p className="text-xs">{gem.story}</p>
              <p className="text-xs pt-1"><strong>Secret Signature Dish:</strong> {gem.specialtyDish}</p>
            </div>

            <button
              onClick={() => {
                setSelectedGem(gem);
                setBookingOpen(true);
              }}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-700 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-purple-500/25 flex items-center justify-center space-x-2"
            >
              <Table className="w-4 h-4" />
              <span>Reserve Table at Hidden Gem</span>
            </button>

          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {bookingOpen && selectedGem && (
        <BookingModal
          restaurant={selectedGem}
          onClose={() => setBookingOpen(false)}
          onBookingComplete={(pass) => {
            setBookingOpen(false);
            setCompletedBooking(pass);
          }}
        />
      )}

      {/* Confirmation Modal Pass */}
      {completedBooking && (
        <BookingConfirmationModal
          booking={completedBooking}
          onClose={() => setCompletedBooking(null)}
        />
      )}

    </div>
  );
}
