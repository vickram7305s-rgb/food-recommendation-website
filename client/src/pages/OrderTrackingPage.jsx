import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Clock, MapPin, Phone, ShoppingBag, ArrowLeft, RefreshCw } from 'lucide-react';
import LiveMapTracker from '../components/LiveMapTracker';

const ORDER_STEPS = [
  'Placed', 'Accepted', 'Preparing', 'Ready', 'Out for Delivery', 'Delivered'
];

export default function OrderTrackingPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchOrder = () => {
    setLoading(true);
    fetch(`/api/orders/${id}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setOrder(data.data);
        }
      })
      .catch(err => console.error('Error fetching order:', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchOrder();
    const interval = setInterval(fetchOrder, 10000); // Live poll every 10s
    return () => clearInterval(interval);
  }, [id]);

  if (loading && !order) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center animate-pulse">
        <div className="w-16 h-16 rounded-full border-4 border-orange-500 border-t-transparent animate-spin mx-auto mb-4" />
        <p className="text-zinc-600 dark:text-zinc-400 font-bold">Loading order status...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-red-500">Order Not Found</h2>
        <Link to="/" className="px-6 py-2.5 rounded-xl bg-orange-500 text-white font-bold text-sm inline-block">
          Back to Home
        </Link>
      </div>
    );
  }

  const currentStepIdx = ORDER_STEPS.indexOf(order.status) !== -1 ? ORDER_STEPS.indexOf(order.status) : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn">
      
      {/* Back Link */}
      <Link to="/" className="inline-flex items-center space-x-2 text-xs font-bold text-zinc-500 hover:text-orange-500">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </Link>

      {/* Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-orange-600 via-amber-500 to-rose-500 text-white shadow-xl flex justify-between items-center">
        <div>
          <span className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full bg-white/20">
            Real-Time Order Tracking
          </span>
          <h1 className="text-3xl font-black mt-2">Order {order.order_code}</h1>
          <p className="text-xs opacity-90 mt-1">{order.restaurant_name} • Total: ₹{order.total_amount}</p>
        </div>

        <button onClick={fetchOrder} className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center space-x-1.5">
          <RefreshCw className="w-4 h-4" />
          <span>Refresh</span>
        </button>
      </div>

      {/* Step Progress Tracker */}
      <div className="glass-card p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl space-y-8">
        <h3 className="text-sm font-black uppercase tracking-wider text-orange-600 dark:text-orange-400">Order Progress</h3>
        
        <div className="relative flex items-center justify-between">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-zinc-200 dark:bg-zinc-800 -translate-y-1/2 z-0" />
          <div
            className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-orange-500 to-amber-500 -translate-y-1/2 z-0 transition-all duration-500"
            style={{ width: `${(currentStepIdx / (ORDER_STEPS.length - 1)) * 100}%` }}
          />

          {ORDER_STEPS.map((stepName, idx) => {
            const isCompleted = idx <= currentStepIdx;
            const isCurrent = idx === currentStepIdx;

            return (
              <div key={stepName} className="relative z-10 flex flex-col items-center space-y-2">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                    isCompleted
                      ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30'
                      : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-500'
                  } ${isCurrent ? 'ring-4 ring-orange-400/40 scale-110' : ''}`}
                >
                  {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                </div>
                <span className={`text-[11px] font-extrabold uppercase text-center hidden sm:block ${isCompleted ? 'text-zinc-900 dark:text-white' : 'text-zinc-400'}`}>
                  {stepName}
                </span>
              </div>
            );
          })}
        </div>

        {/* Current Status Box */}
        <div className="p-5 rounded-2xl bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800/60 text-center space-y-1">
          <span className="text-xs font-black uppercase text-orange-600 dark:text-orange-400">Current Status</span>
          <h4 className="text-xl font-black text-zinc-900 dark:text-white">{order.status}</h4>
          <p className="text-xs text-zinc-500 font-medium">Estimated Delivery Arrival: 18 mins</p>
        </div>

        {/* High-Tech Live Map Telemetry Tracker Component */}
        <LiveMapTracker
          orderId={order.order_code}
          restaurantName={order.restaurant_name}
          deliveryAddress={order.delivery_address || 'Customer Residence (HSR Layout, Bengaluru)'}
        />

        {/* Order Details */}
        <div className="space-y-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
          <h4 className="text-xs font-black uppercase text-zinc-500">Ordered Items</h4>
          <div className="space-y-2">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-xs font-bold text-zinc-800 dark:text-zinc-200 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60">
                <span>{item.quantity}x {item.name}</span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
