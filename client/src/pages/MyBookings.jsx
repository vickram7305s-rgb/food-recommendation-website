import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Users, AlertCircle, XCircle, CheckCircle, RefreshCw, QrCode, CreditCard, ShieldCheck, Navigation } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import BookingConfirmationModal from '../components/BookingConfirmationModal';
import RouteTrackingModal from '../components/RouteTrackingModal';

export default function MyBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('upcoming');
  const [selectedBookingForPass, setSelectedBookingForPass] = useState(null);
  const [trackingBooking, setTrackingBooking] = useState(null);

  const fetchBookings = () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (user?.id) params.append('userId', user.id);
    if (user?.email) params.append('email', user.email);

    fetch(`/api/bookings?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setBookings(data.data || []);
        }
      })
      .catch((err) => console.error('Error fetching bookings:', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchBookings();
  }, [user]);

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this reservation? Your advance deposit will be automatically refunded.')) return;

    try {
      const res = await fetch(`/api/bookings/${bookingId}/cancel`, { method: 'PUT' });
      const data = await res.json();
      if (data.success) {
        alert(data.message || 'Reservation cancelled and deposit refunded successfully!');
        fetchBookings();
      } else {
        alert(data.message || 'Failed to cancel booking.');
      }
    } catch (err) {
      console.error('Error cancelling booking:', err);
    }
  };

  const todayStr = new Date().toISOString().split('T')[0];

  const upcomingBookings = bookings.filter(
    (b) => b.status === 'Confirmed' && b.booking_date >= todayStr
  );
  const pastBookings = bookings.filter(
    (b) => b.status !== 'Confirmed' || b.booking_date < todayStr
  );

  const displayedList = activeTab === 'upcoming' ? upcomingBookings : pastBookings;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-8 rounded-3xl bg-gradient-to-r from-orange-600 via-amber-500 to-rose-500 text-white shadow-xl">
        <div>
          <span className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full bg-white/20">
            Reservation Management
          </span>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight mt-2">
            My Table Reservations & Deposits 🪑
          </h1>
          <p className="text-sm font-semibold opacity-90 mt-1">
            Manage your upcoming restaurant bookings, view advance payment receipts, or request deposit refunds anytime.
          </p>
        </div>

        <button
          onClick={fetchBookings}
          className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center space-x-2 transition-all shrink-0"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Refresh</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-zinc-200 dark:border-zinc-800 space-x-6 text-sm font-extrabold">
        <button
          onClick={() => setActiveTab('upcoming')}
          className={`pb-4 transition-all border-b-2 flex items-center space-x-2 ${
            activeTab === 'upcoming'
              ? 'border-orange-500 text-orange-600 dark:text-orange-400'
              : 'border-transparent text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
          }`}
        >
          <span>Upcoming Reservations</span>
          <span className="px-2 py-0.5 rounded-full bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300 text-xs">
            {upcomingBookings.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('past')}
          className={`pb-4 transition-all border-b-2 flex items-center space-x-2 ${
            activeTab === 'past'
              ? 'border-orange-500 text-orange-600 dark:text-orange-400'
              : 'border-transparent text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
          }`}
        >
          <span>History & Refunds</span>
          <span className="px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 text-xs">
            {pastBookings.length}
          </span>
        </button>
      </div>

      {/* Loading state */}
      {loading ? (
        <div className="p-12 text-center glass-card rounded-2xl animate-pulse">
          <div className="w-12 h-12 rounded-full border-4 border-orange-500 border-t-transparent animate-spin mx-auto mb-4" />
          <p className="text-zinc-600 dark:text-zinc-400 font-semibold">Loading your table reservations...</p>
        </div>
      ) : displayedList.length === 0 ? (
        <div className="p-12 text-center glass-card rounded-3xl space-y-4">
          <Calendar className="w-12 h-12 text-zinc-400 mx-auto" />
          <h3 className="text-lg font-bold text-zinc-700 dark:text-zinc-300">
            No {activeTab} reservations found.
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
            Find your favorite food based on your current mood and book your table with guaranteed advance deposit!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayedList.map((booking) => (
            <div
              key={booking.id}
              className="glass-card rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-lg flex flex-col justify-between space-y-4 hover:shadow-xl transition-all"
            >
              <div>
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <span className="text-[10px] font-black uppercase text-orange-600 dark:text-orange-400 tracking-wider">
                      Booking ID: {booking.booking_code}
                    </span>
                    <h3 className="text-xl font-black text-zinc-900 dark:text-white mt-1">
                      {booking.restaurant_name}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center space-x-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-orange-500" />
                      <span>{booking.restaurant_address}</span>
                    </p>
                  </div>
                  <div className="text-right flex flex-col items-end gap-1">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-black uppercase ${
                        booking.status === 'Confirmed'
                          ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/30'
                          : 'bg-rose-500/10 text-rose-500 border border-rose-500/30'
                      }`}
                    >
                      {booking.status}
                    </span>
                    {booking.deposit_amount > 0 && (
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                        booking.payment_status === 'Refunded'
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300'
                          : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                      }`}>
                        {booking.payment_status === 'Refunded' ? '₹' + booking.deposit_amount + ' Refunded' : '₹' + booking.deposit_amount + ' Deposit Paid'}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 text-xs font-bold">
                  <div>
                    <span className="text-zinc-400 block text-[10px] uppercase font-semibold">Reserved Slot Window</span>
                    <span className="text-zinc-900 dark:text-white font-extrabold">
                      {booking.booking_date} • {booking.booking_time} {booking.end_time ? `– ${booking.end_time}` : ''}
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-400 block text-[10px] uppercase font-semibold">Seating Table</span>
                    <span className="text-zinc-900 dark:text-white font-extrabold">
                      {booking.table_number} ({booking.table_zone}) • ₹{booking.table_charge || 100} Charge
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-400 block text-[10px] uppercase font-semibold">Party Size</span>
                    <span className="text-zinc-900 dark:text-white font-extrabold">{booking.guests} Guests</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 block text-[10px] uppercase font-semibold">Advance Payment</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">
                      ₹{booking.deposit_amount ? booking.deposit_amount.toFixed(2) : '0.00'} ({booking.payment_method || 'UPI'})
                    </span>
                  </div>
                </div>

                {Array.isArray(booking.pre_ordered_dishes) && booking.pre_ordered_dishes.length > 0 && (
                  <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs">
                    <span className="font-extrabold text-amber-700 dark:text-amber-400 block mb-1">
                      🍲 Pre-Ordered Dishes ({booking.pre_ordered_dishes.length}):
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {booking.pre_ordered_dishes.map((d, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded-lg bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-bold text-[11px] border border-amber-200 dark:border-zinc-700">
                          {d.quantity}x {d.name} (₹{d.price * d.quantity})
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setSelectedBookingForPass(booking)}
                    className="px-3.5 py-2 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 hover:bg-orange-500/20 font-bold text-xs flex items-center space-x-1.5"
                  >
                    <QrCode className="w-4 h-4" />
                    <span>View Pass & Receipt</span>
                  </button>

                  <button
                    onClick={() => setTrackingBooking(booking)}
                    className="px-3.5 py-2 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/25 font-bold text-xs flex items-center space-x-1.5 border border-emerald-500/30"
                  >
                    <Navigation className="w-4 h-4 text-emerald-500" />
                    <span>Track Location & Route Map</span>
                  </button>
                </div>

                {booking.status === 'Confirmed' && (
                  <button
                    onClick={() => handleCancelBooking(booking.id)}
                    className="px-3.5 py-2 rounded-xl bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 font-bold text-xs flex items-center space-x-1"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Cancel & Refund</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Confirmation Modal View */}
      {selectedBookingForPass && (
        <BookingConfirmationModal
          booking={selectedBookingForPass}
          onClose={() => setSelectedBookingForPass(null)}
          onOpenRouteMap={() => {
            const current = selectedBookingForPass;
            setSelectedBookingForPass(null);
            setTrackingBooking(current);
          }}
        />
      )}

      {/* Live Route Tracking Modal */}
      {trackingBooking && (
        <RouteTrackingModal
          booking={trackingBooking}
          onClose={() => setTrackingBooking(null)}
        />
      )}
    </div>
  );
}
