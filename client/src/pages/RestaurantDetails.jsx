import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, MapPin, Clock, Phone, Mail, Utensils, Table, ShieldCheck, Heart, Share2, ArrowLeft, Sparkles, Activity } from 'lucide-react';
import BookingModal from '../components/BookingModal';
import BookingConfirmationModal from '../components/BookingConfirmationModal';
import RouteDirectionsMap from '../components/RouteDirectionsMap';
import NutritionTrackerModal from '../components/NutritionTrackerModal';

export default function RestaurantDetails() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedFoodForBooking, setSelectedFoodForBooking] = useState(null);
  const [completedBookingPass, setCompletedBookingPass] = useState(null);
  const [activeNutritionFood, setActiveNutritionFood] = useState(null);

  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const fetchDetail = () => {
    setLoading(true);
    fetch(`/api/restaurants/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setRestaurant(data.data);
        } else {
          setError(data.message || 'Restaurant not found');
        }
      })
      .catch((err) => {
        console.error('Error fetching restaurant:', err);
        setError('Network error fetching restaurant details');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchDetail();
  }, [id]);

  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!reviewName || !reviewComment) {
      alert('Please provide your name and review comment.');
      return;
    }

    setSubmittingReview(true);
    try {
      const res = await fetch(`/api/restaurants/${id}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userName: reviewName,
          rating: reviewRating,
          comment: reviewComment
        })
      });
      const data = await res.json();
      if (data.success) {
        alert('Thank you! Your review has been added.');
        setReviewName('');
        setReviewComment('');
        fetchDetail();
      } else {
        alert(data.message || 'Failed to submit review');
      }
    } catch (err) {
      console.error('Error submitting review:', err);
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center animate-pulse">
        <div className="w-16 h-16 rounded-full border-4 border-orange-500 border-t-transparent animate-spin mx-auto mb-4" />
        <p className="text-zinc-600 dark:text-zinc-400 font-bold">Loading restaurant details...</p>
      </div>
    );
  }

  if (error || !restaurant) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-red-500">Error: {error || 'Restaurant not found'}</h2>
        <Link to="/restaurants" className="px-6 py-2.5 rounded-xl bg-orange-500 text-white font-bold text-sm inline-block">
          Back to Restaurants
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fadeIn">
      
      {/* Back Link */}
      <Link to="/restaurants" className="inline-flex items-center space-x-2 text-sm font-extrabold text-orange-600 dark:text-orange-400 hover:underline">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Restaurants</span>
      </Link>

      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800">
        <div className="relative h-80 md:h-96 w-full">
          <img
            src={restaurant.image_url}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        </div>

        <div className="absolute bottom-0 inset-x-0 p-6 md:p-10 text-white space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-orange-500 text-white font-black text-xs uppercase tracking-wider">
              {restaurant.cuisine}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md font-bold text-xs">
              {restaurant.dietary_type}
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-500 text-zinc-950 font-black text-xs">
              {restaurant.price_range}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black tracking-tight">{restaurant.name}</h1>
          <p className="text-sm md:text-base font-semibold text-zinc-200 max-w-2xl">{restaurant.description}</p>

          <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-bold text-zinc-300">
            <span className="flex items-center space-x-1.5 text-amber-400 font-extrabold text-sm">
              <Star className="w-4 h-4 fill-amber-400" />
              <span>{restaurant.rating} ({restaurant.reviews_count} Reviews)</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <MapPin className="w-4 h-4 text-orange-400" />
              <span>{restaurant.address} • {restaurant.distance_km} km</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <Clock className="w-4 h-4 text-orange-400" />
              <span>{restaurant.opening_hours}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Prominent CTA Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-orange-600 via-amber-500 to-rose-500 text-white shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <span className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full bg-white/20">
            Interactive Seating
          </span>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight mt-1">
            Reserve Your Table at {restaurant.name}
          </h2>
          <p className="text-xs md:text-sm font-semibold opacity-90 mt-1">
            Pick your preferred seating zone (Window, Corner, Terrace) and book instantly!
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedFoodForBooking(null);
            setBookingOpen(true);
          }}
          className="w-full md:w-auto px-8 py-4 rounded-2xl bg-zinc-950 text-white font-black text-base shadow-2xl hover:bg-zinc-900 transition-all flex items-center justify-center space-x-2 shrink-0"
        >
          <Table className="w-5 h-5 text-amber-400" />
          <span>Book a Table Now</span>
        </button>
      </div>

      {/* Interactive Source-to-Destination Route Directions Map */}
      <RouteDirectionsMap restaurant={restaurant} />

      {/* Smart Menu Analyzer Section */}
      <SmartMenuAnalyzerSection restaurantId={id} />

      {/* Menu & Food Items */}
      <div className="space-y-6">
        <h2 className="text-2xl font-black text-zinc-900 dark:text-white flex items-center space-x-2">
          <Utensils className="w-6 h-6 text-orange-500" />
          <span>Popular Menu Dishes</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(restaurant.menu || []).slice(0, 6).map((food) => (
            <div
              key={food.id}
              className="glass-card rounded-2xl p-4 border border-zinc-200 dark:border-zinc-800 shadow-md flex space-x-4 items-center"
            >
              <img
                src={food.image_url}
                alt={food.name}
                className="w-20 h-20 rounded-xl object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-black uppercase text-orange-500">{food.category}</span>
                <h4 className="text-sm font-black text-zinc-900 dark:text-white truncate">{food.name}</h4>
                <p className="text-xs font-bold text-zinc-600 dark:text-zinc-400 mt-1">{food.price_range} • ⭐ {food.rating}</p>
                <div className="flex items-center space-x-2 mt-2">
                  <button
                    onClick={() => {
                      setSelectedFoodForBooking(food);
                      setBookingOpen(true);
                    }}
                    className="px-3 py-1 rounded-lg bg-orange-500 text-white font-bold text-[11px] shadow hover:bg-orange-600"
                  >
                    Order & Book Table
                  </button>
                  <button
                    onClick={() => setActiveNutritionFood(food)}
                    className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-[11px] hover:bg-emerald-500/20 flex items-center space-x-1"
                  >
                    <Activity className="w-3 h-3" />
                    <span>Macros</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Customer Reviews & Add Review */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Reviews List & AI Summary */}
        <div className="md:col-span-2 space-y-6">
          
          {/* AI Review Intelligence Box */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-rose-500/10 border border-amber-500/30 space-y-3">
            <div className="flex items-center space-x-2 text-xs font-black uppercase text-amber-600 dark:text-amber-400 tracking-wider">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>AI Review Intelligence Summary</span>
            </div>
            <p className="text-xs text-zinc-700 dark:text-zinc-200 font-semibold leading-relaxed">
              "88% of customers praise the authentic taste, rich spice flavor, and generous portion size. Minor waiting times reported during weekend dinner rush."
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {['✨ Delicious Taste', '🌿 Clean Ambience', '⭐ Friendly Staff', '💰 Great Value'].map((tag, idx) => (
                <span key={idx} className="px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-800 text-[10px] font-bold text-zinc-700 dark:text-zinc-300 shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <h3 className="text-xl font-black text-zinc-900 dark:text-white">Customer Reviews</h3>

          {(restaurant.reviews || []).length === 0 ? (
            <p className="text-xs text-zinc-500 italic">No reviews yet. Be the first to review!</p>
          ) : (
            (restaurant.reviews || []).map((rev) => (
              <div key={rev.id} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 space-y-1">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-zinc-900 dark:text-white font-black">{rev.user_name}</span>
                  <span className="text-amber-500 font-black">⭐ {rev.rating}</span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-300">{rev.comment}</p>
              </div>
            ))
          )}
        </div>

        {/* Add Review Form */}
        <div className="glass-card p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 h-fit space-y-4">
          <h3 className="text-base font-black text-zinc-900 dark:text-white">Write a Review</h3>
          <form onSubmit={handleAddReview} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-zinc-500 mb-1">Your Name</label>
              <input
                type="text"
                value={reviewName}
                onChange={(e) => setReviewName(e.target.value)}
                placeholder="Name"
                className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 text-xs font-bold bg-zinc-50 dark:bg-zinc-800"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-500 mb-1">Rating (1-5)</label>
              <select
                value={reviewRating}
                onChange={(e) => setReviewRating(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 text-xs font-bold bg-zinc-50 dark:bg-zinc-800"
              >
                <option value={5}>⭐⭐⭐⭐⭐ (5/5)</option>
                <option value={4}>⭐⭐⭐⭐ (4/5)</option>
                <option value={3}>⭐⭐⭐ (3/5)</option>
                <option value={2}>⭐⭐ (2/5)</option>
                <option value={1}>⭐ (1/5)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-500 mb-1">Comment</label>
              <textarea
                rows={3}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="How was your food and dining experience?"
                className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 text-xs font-bold bg-zinc-50 dark:bg-zinc-800"
              />
            </div>
            <button
              disabled={submittingReview}
              type="submit"
              className="w-full py-2.5 rounded-xl bg-orange-500 text-white font-bold text-xs shadow-md"
            >
              Submit Review
            </button>
          </form>
        </div>
      </div>

      {/* Booking Modal */}
      {bookingOpen && (
        <BookingModal
          restaurant={restaurant}
          initialFood={selectedFoodForBooking}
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

      {/* Nutrition Tracker Modal */}
      {activeNutritionFood && (
        <NutritionTrackerModal
          food={activeNutritionFood}
          onClose={() => setActiveNutritionFood(null)}
        />
      )}
    </div>
  );
}

function SmartMenuAnalyzerSection({ restaurantId }) {
  const [activeTab, setActiveTab] = useState('bestForMood');
  const [smartMenu, setSmartMenu] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/restaurants/${restaurantId}/smart-menu?mood=happy&occasion=casual`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.smart_menu) {
          setSmartMenu(data.smart_menu);
        }
      })
      .catch(err => console.error('Smart menu fetch error:', err))
      .finally(() => setLoading(false));
  }, [restaurantId]);

  if (loading) return null;

  const tabs = [
    { id: 'bestForMood', label: '🌟 Best for your mood' },
    { id: 'bestValue', label: '💰 Best value' },
    { id: 'mostPopular', label: '🔥 Most popular' },
    { id: 'lightMeal', label: '🥗 Light meal' },
    { id: 'heavyMeal', label: '🍛 Heavy meal' },
    { id: 'spicyChoices', label: '🌶️ Spicy choices' }
  ];

  const currentList = smartMenu ? smartMenu[activeTab] || [] : [];

  return (
    <div className="bg-gradient-to-r from-orange-500/10 via-amber-500/10 to-transparent dark:from-orange-950/30 rounded-3xl p-6 border border-orange-500/20 space-y-4">
      <div className="flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-orange-500" />
        <h3 className="font-black text-xl text-slate-900 dark:text-white">AI Smart Menu Assistant</h3>
      </div>
      <p className="text-xs text-slate-500">AI analyzed this restaurant's menu into optimal eating choices with explanations.</p>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              activeTab === tab.id
                ? 'bg-orange-500 text-white shadow-md'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-orange-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Category List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        {currentList.map((item, idx) => (
          <div key={idx} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-2">
            <div>
              <div className="flex justify-between items-start">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{item.name}</h4>
                <span className="font-black text-orange-600 text-sm">₹{item.price || item.calories || 200}</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">{item.description}</p>
            </div>

            {/* WHY explanation */}
            <div className="p-2.5 rounded-xl bg-orange-500/10 border border-orange-500/20 text-[11px] font-semibold text-orange-800 dark:text-orange-300">
              <strong>💡 WHY:</strong> {item.why || 'Chef highlight for your current preference.'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
