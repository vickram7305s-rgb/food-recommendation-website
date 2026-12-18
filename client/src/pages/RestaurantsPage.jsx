import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Star, Utensils, Filter, ArrowRight, Table, Navigation, ArrowUpDown } from 'lucide-react';
import BookingModal from '../components/BookingModal';
import BookingConfirmationModal from '../components/BookingConfirmationModal';
import { useLocationContext } from '../context/LocationContext';

export default function RestaurantsPage() {
  const { userCoords, calculateDistanceKm, requestLocationPermission, locationStatus } = useLocationContext();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [selectedPrice, setSelectedPrice] = useState('All');
  const [sortBy, setSortBy] = useState('distance'); // 'distance' | 'rating' | 'price'

  const [bookingRestaurant, setBookingRestaurant] = useState(null);
  const [completedBookingPass, setCompletedBookingPass] = useState(null);

  const cuisines = [
    'All', 'South Indian', 'Indian', 'Italian', 'Chinese', 'Arabian', 'Desserts', 'Mexican'
  ];

  const priceRanges = ['All', 'Under ₹200', '₹200–₹400', '₹400–₹700', '₹700+'];

  const fetchRestaurants = () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (selectedCuisine !== 'All') params.append('cuisine', selectedCuisine);
    if (selectedPrice !== 'All') params.append('priceRange', selectedPrice);

    fetch(`/api/restaurants?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          const raw = data.data || [];
          const processed = raw.map(rest => {
            const calculatedDist = calculateDistanceKm(
              userCoords.lat,
              userCoords.lng,
              rest.latitude || 12.9716,
              rest.longitude || 77.5946
            );
            return {
              ...rest,
              distance_km: calculatedDist > 0 ? calculatedDist : (rest.distance_km || 1.2)
            };
          });
          setRestaurants(processed);
        }
      })
      .catch((err) => console.error('Error fetching restaurants:', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchRestaurants();
  }, [selectedCuisine, selectedPrice, userCoords]);

  // Sort restaurants
  const sortedRestaurants = [...restaurants].sort((a, b) => {
    if (sortBy === 'distance') return a.distance_km - b.distance_km;
    if (sortBy === 'rating') return b.rating - a.rating;
    return (a.avg_price_num || 300) - (b.avg_price_num || 300);
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn">
      
      {/* Hero Header */}
      <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-r from-orange-600 via-amber-500 to-rose-500 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full bg-white/20">
              GPS Navigation & Discovery
            </span>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-400 text-zinc-950 flex items-center space-x-1">
              <Navigation className="w-3.5 h-3.5 inline" />
              <span>Nearby First ({userCoords.address.split('(')[0].trim()})</span>
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight">
            Nearby Restaurants & Seating 🍽️
          </h1>
          <p className="text-base font-semibold opacity-90">
            Discover dining spots closest to your live coordinates, view turn-by-turn route maps, and reserve your table instantly.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="glass-card p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-md space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-zinc-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && fetchRestaurants()}
              placeholder="Search by restaurant name, cuisine, or address..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm font-bold focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <button
            onClick={fetchRestaurants}
            className="px-6 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-md"
          >
            Search
          </button>
        </div>

        {/* Cuisine Pills & Sorting Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold uppercase text-zinc-500 mr-1 flex items-center space-x-1">
              <Filter className="w-3.5 h-3.5" />
              <span>Cuisine:</span>
            </span>
            {cuisines.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCuisine(c)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  selectedCuisine === c
                    ? 'bg-orange-500 text-white shadow-md'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-orange-100'
                }`}
              >
                {c}
              </button>
            ))}

            {/* Quick Special Mode Pills */}
            <button
              onClick={() => {
                setSelectedPrice('Under ₹200');
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all border ${
                selectedPrice === 'Under ₹200'
                  ? 'bg-emerald-500 text-white border-emerald-500 shadow-md'
                  : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20'
              }`}
            >
              🎓 Student Mode (Under ₹150)
            </button>

            <button
              onClick={() => {
                setSelectedCuisine('All');
                setSearch('Romantic');
                fetchRestaurants();
              }}
              className="px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all border bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/30 hover:bg-rose-500/20"
            >
              ❤️ Romantic Date Night
            </button>
          </div>

          {/* Sort Selector */}
          <div className="flex items-center space-x-2 shrink-0 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-2xl border border-zinc-200 dark:border-zinc-700">
            <span className="text-[11px] font-extrabold uppercase text-zinc-500 px-2 flex items-center space-x-1">
              <ArrowUpDown className="w-3 h-3" />
              <span>Sort:</span>
            </span>
            {[
              { id: 'distance', label: '📍 Nearest First' },
              { id: 'rating', label: '⭐ Top Rated' },
              { id: 'price', label: '💰 Price' }
            ].map((s) => (
              <button
                key={s.id}
                onClick={() => setSortBy(s.id)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                  sortBy === s.id
                    ? 'bg-orange-500 text-white shadow'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Restaurant List Grid */}
      {loading ? (
        <div className="p-12 text-center glass-card rounded-3xl animate-pulse">
          <div className="w-12 h-12 rounded-full border-4 border-orange-500 border-t-transparent animate-spin mx-auto mb-4" />
          <p className="text-zinc-600 dark:text-zinc-400 font-semibold">Loading available restaurants...</p>
        </div>
      ) : restaurants.length === 0 ? (
        <div className="p-12 text-center glass-card rounded-3xl space-y-3">
          <Utensils className="w-12 h-12 text-zinc-400 mx-auto" />
          <h3 className="text-lg font-bold text-zinc-700 dark:text-zinc-300">No restaurants match your filter.</h3>
          <p className="text-xs text-zinc-500">Try adjusting your cuisine or search query.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedRestaurants.map((rest) => (
            <div
              key={rest.id}
              className="glass-card rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-xl hover:shadow-2xl transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Image & Badges */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={rest.image_url}
                    alt={rest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-extrabold flex items-center space-x-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{rest.rating} ({rest.reviews_count})</span>
                  </div>
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-orange-500 text-white text-xs font-black shadow-md">
                    {rest.price_range}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <div>
                    <span className="text-[10px] font-black uppercase text-orange-600 dark:text-orange-400 tracking-wider">
                      {rest.cuisine} • {rest.dietary_type}
                    </span>
                    <h3 className="text-xl font-black text-zinc-900 dark:text-white tracking-tight mt-0.5">
                      {rest.name}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 mt-1">
                      {rest.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-xs font-bold text-zinc-600 dark:text-zinc-300 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-orange-500" />
                      <span>{rest.distance_km} km away</span>
                    </span>

                    <span className="flex items-center space-x-1 text-emerald-600 dark:text-emerald-400">
                      <Table className="w-3.5 h-3.5" />
                      <span>{rest.available_tables_count || 5} Tables Free</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="p-6 pt-0 flex items-center gap-2">
                <Link
                  to={`/restaurants/${rest.id}`}
                  className="flex-1 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-center font-bold text-xs hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                >
                  View Details
                </Link>
                <button
                  onClick={() => setBookingRestaurant(rest)}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-black text-xs shadow-md hover:opacity-95 transition-all text-center"
                >
                  Book Table
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Booking Modal */}
      {bookingRestaurant && (
        <BookingModal
          restaurant={bookingRestaurant}
          onClose={() => setBookingRestaurant(null)}
          onBookingComplete={(newBooking) => {
            setBookingRestaurant(null);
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
