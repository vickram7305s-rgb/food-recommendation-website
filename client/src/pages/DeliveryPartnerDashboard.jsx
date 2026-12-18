import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bike, MapPin, CheckCircle, Navigation, DollarSign, Clock, UserCheck, Activity, Power, PhoneCall } from 'lucide-react';
import io from 'socket.io-client';

export default function DeliveryPartnerDashboard() {
  const [driver, setDriver] = useState({
    name: 'Speedy Rider',
    status: 'Online',
    rating: 4.9,
    total_deliveries: 18,
    earnings_today: 1250,
    current_lat: 11.6643,
    current_lng: 78.1460
  });

  const [requests, setRequests] = useState([]);
  const [activeDelivery, setActiveDelivery] = useState(null);
  const [socket, setSocket] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize Socket connection
  useEffect(() => {
    const s = io(window.location.origin);
    setSocket(s);
    return () => s.disconnect();
  }, []);

  // Fetch driver profile & delivery requests
  useEffect(() => {
    fetchDriverProfile();
    fetchRequests();
  }, []);

  const fetchDriverProfile = async () => {
    try {
      const res = await fetch('/api/delivery/profile');
      const data = await res.json();
      if (data.success && data.driver) {
        setDriver(data.driver);
      }
    } catch (e) {
      console.warn('Using default driver profile');
    } finally {
      setLoading(false);
    }
  };

  const fetchRequests = async () => {
    try {
      const res = await fetch('/api/delivery/requests');
      const data = await res.json();
      if (data.success && data.deliveries) {
        setRequests(data.deliveries);
      }
    } catch (e) {
      console.warn('Error fetching delivery requests');
    }
  };

  const toggleStatus = async () => {
    const newStatus = driver.status === 'Online' ? 'Offline' : 'Online';
    setDriver(prev => ({ ...prev, status: newStatus }));

    try {
      await fetch('/api/delivery/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
    } catch (e) {
      // Offline fallback toggle handled locally
    }
  };

  const acceptDelivery = async (order) => {
    try {
      const res = await fetch(`/api/delivery/accept/${order.id}`, { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        setActiveDelivery({ ...order, status: 'Delivery Partner Assigned' });
        setRequests(prev => prev.filter(r => r.id !== order.id));
        if (socket) {
          socket.emit('join_order_room', order.id);
        }
      }
    } catch (e) {
      setActiveDelivery({ ...order, status: 'Delivery Partner Assigned' });
    }
  };

  const updateStatus = async (newStatus) => {
    if (!activeDelivery) return;

    try {
      await fetch(`/api/delivery/order-status/${activeDelivery.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
    } catch (e) {
      console.warn('Failed to post status update');
    }

    setActiveDelivery(prev => ({ ...prev, status: newStatus }));

    if (socket) {
      socket.emit('update_order_status', {
        orderId: activeDelivery.id,
        status: newStatus
      });
    }

    if (newStatus === 'Delivered') {
      setDriver(prev => ({
        ...prev,
        total_deliveries: prev.total_deliveries + 1,
        earnings_today: prev.earnings_today + 80
      }));
      setTimeout(() => setActiveDelivery(null), 3000);
    }
  };

  // GPS Simulation emitter
  const simulateGPSMovement = () => {
    if (!activeDelivery || !socket) return;
    const newLat = driver.current_lat + (Math.random() - 0.5) * 0.005;
    const newLng = driver.current_lng + (Math.random() - 0.5) * 0.005;

    setDriver(prev => ({ ...prev, current_lat: newLat, current_lng: newLng }));

    socket.emit('update_driver_location', {
      orderId: activeDelivery.id,
      driverId: driver.name,
      lat: newLat,
      lng: newLng,
      status: activeDelivery.status
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 md:p-8 text-slate-800 dark:text-white">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Header Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-500 to-amber-500 flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-brand-500/20">
              <Bike className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-black">{driver.name}</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2 mt-0.5">
                <span className="flex items-center gap-1 text-amber-500 font-semibold">
                  ★ {driver.rating}
                </span>
                • Vehicle: Electric Scooter
              </p>
            </div>
          </div>

          {/* Status Toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleStatus}
              className={`px-5 py-3 rounded-2xl font-bold text-sm flex items-center gap-2 shadow-lg transition-all ${
                driver.status === 'Online'
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/25'
                  : 'bg-slate-300 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Power className="w-4 h-4" />
              {driver.status === 'Online' ? 'YOU ARE ONLINE' : 'GO ONLINE'}
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex justify-between items-center text-slate-400 text-xs font-semibold mb-2">
              <span>TODAY'S EARNINGS</span>
              <DollarSign className="w-4 h-4 text-emerald-500" />
            </div>
            <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">₹{driver.earnings_today}</p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex justify-between items-center text-slate-400 text-xs font-semibold mb-2">
              <span>COMPLETED DELIVERIES</span>
              <CheckCircle className="w-4 h-4 text-brand-500" />
            </div>
            <p className="text-2xl font-black text-slate-900 dark:text-white">{driver.total_deliveries}</p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex justify-between items-center text-slate-400 text-xs font-semibold mb-2">
              <span>DRIVER RATING</span>
              <UserCheck className="w-4 h-4 text-amber-500" />
            </div>
            <p className="text-2xl font-black text-amber-500">{driver.rating} / 5.0</p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex justify-between items-center text-slate-400 text-xs font-semibold mb-2">
              <span>ACTIVE STATUS</span>
              <Activity className="w-4 h-4 text-blue-500" />
            </div>
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
              driver.status === 'Online' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-slate-500/10 text-slate-500'
            }`}>
              {driver.status}
            </span>
          </div>
        </div>

        {/* Active Delivery Control Panel */}
        {activeDelivery && (
          <div className="bg-gradient-to-r from-brand-500/10 to-amber-500/10 border-2 border-brand-500 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex justify-between items-center">
              <span className="px-3 py-1 bg-brand-500 text-white font-bold text-xs rounded-full uppercase tracking-wider">
                Active Delivery Task
              </span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Order #{activeDelivery.order_code || activeDelivery.id?.substring(0, 8)}
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                <h4 className="text-xs text-slate-400 font-bold uppercase mb-1">Pickup From</h4>
                <p className="font-bold text-slate-800 dark:text-white">{activeDelivery.restaurant_name || 'Restaurant Partner'}</p>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-brand-500" /> {activeDelivery.restaurant_address || 'Salem Central'}
                </p>
              </div>

              <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                <h4 className="text-xs text-slate-400 font-bold uppercase mb-1">Deliver To</h4>
                <p className="font-bold text-slate-800 dark:text-white">{activeDelivery.user_name || 'Customer'}</p>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                  <Navigation className="w-3.5 h-3.5 text-emerald-500" /> {activeDelivery.delivery_address || 'Home Address'}
                </p>
              </div>
            </div>

            {/* Action Workflow Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex gap-2">
                <button
                  onClick={() => updateStatus('Picked Up')}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition"
                >
                  Mark Picked Up
                </button>
                <button
                  onClick={() => updateStatus('Out for Delivery')}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold transition"
                >
                  Out for Delivery
                </button>
                <button
                  onClick={() => updateStatus('Delivered')}
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition"
                >
                  Mark Delivered
                </button>
              </div>

              <button
                onClick={simulateGPSMovement}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
              >
                <Navigation className="w-3.5 h-3.5 text-amber-400" /> Simulate GPS Location
              </button>
            </div>
          </div>
        )}

        {/* Delivery Requests Feed */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-brand-500" /> Available Delivery Orders ({requests.length})
            </h3>
            <button
              onClick={fetchRequests}
              className="text-xs text-brand-500 font-bold hover:underline"
            >
              Refresh Feed
            </button>
          </div>

          {requests.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-sm">
              No pending delivery requests in your area right now.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {requests.map((order) => (
                <div
                  key={order.id}
                  className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-800 flex justify-between items-center"
                >
                  <div>
                    <span className="text-xs font-bold text-brand-500">Order #{order.order_code || order.id?.substring(0, 6)}</span>
                    <h4 className="font-bold text-sm text-slate-800 dark:text-white mt-1">
                      {order.restaurant_name || 'Restaurant'}
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Amount: ₹{order.total_amount} • Est. Earning: ₹75
                    </p>
                  </div>

                  <button
                    onClick={() => acceptDelivery(order)}
                    className="px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs rounded-xl shadow-md transition"
                  >
                    Accept Order
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
