import React, { useState } from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, Sparkles, ShieldCheck, Tag, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function FoodOrderingModal({ initialFood = null, restaurant = null, onClose, onOrderPlaced }) {
  const { user } = useAuth();
  const [cart, setCart] = useState(
    initialFood ? [{ ...initialFood, quantity: 1, special_instructions: '' }] : []
  );

  const [orderType, setOrderType] = useState('Delivery'); // 'Dine-in', 'Takeaway', 'Delivery'
  const [userName, setUserName] = useState(user?.name || '');
  const [userPhone, setUserPhone] = useState('+91 98765 43210');
  const [deliveryAddress, setDeliveryAddress] = useState('123 Indiranagar 100ft Rd, Bengaluru');
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);

  const [aiUpsell, setAiUpsell] = useState({
    name: 'Cooling Iced Mint Limeade',
    price: 70,
    reason: 'Fits your remaining budget and pairs well with your food selection!'
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const updateQuantity = (idx, delta) => {
    setCart((prev) => {
      const updated = [...prev];
      const newQty = updated[idx].quantity + delta;
      if (newQty <= 0) {
        return updated.filter((_, i) => i !== idx);
      }
      updated[idx].quantity = newQty;
      return updated;
    });
  };

  const addUpsellItem = () => {
    setCart((prev) => [
      ...prev,
      {
        id: 'upsell-limeade',
        name: aiUpsell.name,
        price: aiUpsell.price,
        quantity: 1,
        special_instructions: ''
      }
    ]);
    setAiUpsell(null);
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = +(subtotal * 0.05).toFixed(2);
  const deliveryFee = orderType === 'Delivery' ? 40 : 0;
  const total = Math.max(0, +(subtotal - appliedDiscount + tax + deliveryFee).toFixed(2));

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'MOOD50') {
      setAppliedDiscount(50);
      alert('Coupon MOOD50 applied! ₹50 OFF');
    } else {
      alert('Invalid coupon code. Try MOOD50');
    }
  };

  const handlePlaceOrder = async () => {
    if (cart.length === 0) {
      setError('Your cart is empty.');
      return;
    }
    if (!userName || !userPhone) {
      setError('Please provide your name and phone number.');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id || null,
          userName,
          userPhone,
          restaurantId: restaurant?.id || 'd2d9d9fb-1554-4622-b47d-5c735fc10acf',
          orderType,
          items: cart.map(i => ({ food_id: i.id, name: i.name, price: i.price, quantity: i.quantity })),
          deliveryAddress,
          couponCode
        })
      });

      const data = await res.json();
      if (data.success) {
        if (onOrderPlaced) onOrderPlaced(data.data);
      } else {
        setError(data.message || 'Failed to place order.');
      }
    } catch (err) {
      console.error('Order error:', err);
      setError('Network error placing order.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl glass-card rounded-3xl overflow-hidden shadow-2xl border border-white/20 dark:border-zinc-800 bg-white dark:bg-zinc-900 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-orange-600 via-amber-500 to-rose-500 text-white flex justify-between items-center shadow-md">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-6 h-6 text-amber-200" />
            <div>
              <h3 className="text-xl font-black">Food Checkout & Order</h3>
              <p className="text-xs opacity-90">{restaurant?.name || 'Mood2Food Dining Partner'}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-600 text-xs font-bold border border-red-200">
              ⚠️ {error}
            </div>
          )}

          {/* Order Type Toggle */}
          <div>
            <label className="block text-xs font-black uppercase text-zinc-500 mb-2">Order Type</label>
            <div className="grid grid-cols-3 gap-3">
              {['Dine-in', 'Takeaway', 'Delivery'].map((type) => (
                <button
                  key={type}
                  onClick={() => setOrderType(type)}
                  className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${
                    orderType === type
                      ? 'bg-orange-500 text-white border-orange-600 shadow-md'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Cart Items List */}
          <div className="space-y-3">
            <label className="block text-xs font-black uppercase text-zinc-500">Cart Items ({cart.length})</label>
            {cart.map((item, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 flex justify-between items-center">
                <div>
                  <h4 className="text-sm font-black text-zinc-900 dark:text-white">{item.name}</h4>
                  <span className="text-xs font-bold text-orange-600 dark:text-orange-400">₹{item.price} each</span>
                </div>
                <div className="flex items-center space-x-3">
                  <button onClick={() => updateQuantity(idx, -1)} className="p-1 rounded-lg bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300">
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-sm font-black">{item.quantity}</span>
                  <button onClick={() => updateQuantity(idx, 1)} className="p-1 rounded-lg bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300">
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* AI Cart Upsell Box */}
          {aiUpsell && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 to-orange-500/15 border border-amber-500/30 flex justify-between items-center">
              <div>
                <div className="flex items-center space-x-1.5 text-xs font-black uppercase text-amber-600 dark:text-amber-400">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>AI Cart Recommendation</span>
                </div>
                <p className="text-xs font-bold text-zinc-900 dark:text-white mt-0.5">{aiUpsell.name} (+₹{aiUpsell.price})</p>
                <p className="text-[11px] text-zinc-500">{aiUpsell.reason}</p>
              </div>
              <button
                onClick={addUpsellItem}
                className="px-3.5 py-1.5 rounded-xl bg-amber-500 text-zinc-950 font-black text-xs shadow-md shrink-0"
              >
                + Add Item
              </button>
            </div>
          )}

          {/* User Contact Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-zinc-500 uppercase">Your Name</label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-zinc-500 uppercase">Phone Number</label>
              <input
                type="tel"
                value={userPhone}
                onChange={(e) => setUserPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs font-bold"
              />
            </div>
          </div>

          {orderType === 'Delivery' && (
            <div>
              <label className="block text-[11px] font-bold text-zinc-500 uppercase">Delivery Address</label>
              <input
                type="text"
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs font-bold"
              />
            </div>
          )}

          {/* Coupon Input */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Coupon Code (e.g. MOOD50)"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              className="flex-1 px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs font-bold uppercase"
            />
            <button
              type="button"
              onClick={handleApplyCoupon}
              className="px-4 py-2 rounded-xl bg-zinc-800 text-white font-bold text-xs"
            >
              Apply
            </button>
          </div>

          {/* Bill Summary Box */}
          <div className="p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-800/80 space-y-2 text-xs font-bold">
            <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
              <span>Subtotal:</span>
              <span>₹{subtotal}</span>
            </div>
            {appliedDiscount > 0 && (
              <div className="flex justify-between text-emerald-600">
                <span>Coupon Discount:</span>
                <span>-₹{appliedDiscount}</span>
              </div>
            )}
            <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
              <span>GST & Tax (5%):</span>
              <span>₹{tax}</span>
            </div>
            {orderType === 'Delivery' && (
              <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                <span>Delivery Fee:</span>
                <span>₹{deliveryFee}</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-black text-zinc-900 dark:text-white pt-2 border-t border-zinc-200 dark:border-zinc-700">
              <span>Total Payable:</span>
              <span className="text-orange-600 dark:text-orange-400">₹{total}</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-zinc-50 dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 flex justify-between items-center">
          <div>
            <span className="text-[10px] font-extrabold uppercase text-zinc-400">Total</span>
            <p className="text-xl font-black text-orange-600 dark:text-orange-400">₹{total}</p>
          </div>
          <button
            disabled={submitting}
            onClick={handlePlaceOrder}
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 text-white font-black text-sm shadow-xl shadow-orange-500/30 flex items-center space-x-2"
          >
            {submitting ? <span>Placing Order...</span> : <span>Place Order & Pay</span>}
          </button>
        </div>

      </div>
    </div>
  );
}
