import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingBag, X, Plus, Minus, Trash2, Tag, ArrowRight, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CartDrawer() {
  const {
    cartItems,
    restaurant,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    deliveryFee,
    platformFee,
    taxes,
    discount,
    grandTotal,
    appliedCoupon,
    couponError,
    applyCoupon,
    removeCoupon
  } = useCart();

  const [inputCoupon, setInputCoupon] = useState('');
  const [isOrdering, setIsOrdering] = useState(false);
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const handleApply = (e) => {
    e.preventDefault();
    applyCoupon(inputCoupon);
    setInputCoupon('');
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) return;
    setIsOrdering(true);

    try {
      const orderPayload = {
        user_name: 'Customer',
        user_phone: '9876543210',
        restaurant_id: restaurant?.id || 'rest-1',
        order_type: 'Delivery',
        items: cartItems,
        total_amount: grandTotal,
        discount_amount: discount,
        tax_amount: taxes,
        delivery_fee: deliveryFee
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });
      const data = await res.json();

      setIsOrdering(false);
      setIsCartOpen(false);

      if (data.success && data.order) {
        clearCart();
        navigate(`/order-tracking/${data.order.id}`);
      } else {
        alert('Order placed successfully!');
        clearCart();
        navigate('/orders');
      }
    } catch (err) {
      setIsOrdering(false);
      alert('Network error while placing order.');
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-full max-w-md bg-white dark:bg-slate-900 h-full flex flex-col shadow-2xl relative border-l border-slate-200 dark:border-slate-800"
        >
          {/* Header */}
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-850">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-brand-500/10 text-brand-500 rounded-xl">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 dark:text-white">Your Food Cart</h3>
                {restaurant && (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    From <span className="font-medium text-brand-500">{restaurant.name}</span>
                  </p>
                )}
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
                <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full mb-4">
                  <ShoppingBag className="w-10 h-10 text-slate-400" />
                </div>
                <h4 className="font-semibold text-slate-700 dark:text-slate-200 mb-1">Your cart is empty</h4>
                <p className="text-xs text-slate-500 max-w-xs mb-4">
                  Explore delicious recommendations based on your current mood and taste preferences!
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-sm font-medium transition"
                >
                  Explore Restaurants
                </button>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center text-xs text-slate-500 pb-2 border-b border-slate-100 dark:border-slate-800">
                  <span>{cartItems.length} items in cart</span>
                  <button onClick={clearCart} className="text-red-500 hover:underline flex items-center gap-1">
                    <Trash2 className="w-3 h-3" /> Clear
                  </button>
                </div>

                {cartItems.map((item) => (
                  <div
                    key={item.itemKey}
                    className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 flex gap-3 items-center"
                  >
                    <img
                      src={item.image_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=150&q=80'}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2.5 h-2.5 rounded-full ${item.vegetarian ? 'bg-emerald-500' : 'bg-red-500'}`} />
                        <h4 className="font-semibold text-sm text-slate-800 dark:text-white truncate">
                          {item.name}
                        </h4>
                      </div>

                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        ₹{item.price} • {item.spiceLevel}
                        {item.addOns?.length > 0 && ` • +${item.addOns.join(', ')}`}
                      </p>

                      <div className="flex items-center justify-between mt-2">
                        <span className="font-bold text-sm text-slate-900 dark:text-white">
                          ₹{(item.price + (item.addOns?.length || 0) * 30) * item.quantity}
                        </span>

                        <div className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-0.5">
                          <button
                            onClick={() => updateQuantity(item.itemKey, -1)}
                            className="text-slate-500 hover:text-red-500 text-xs font-bold"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-semibold px-1">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.itemKey, 1)}
                            className="text-slate-500 hover:text-brand-500 text-xs font-bold"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Promo Coupon Section */}
                <div className="mt-4 p-3 bg-brand-500/5 dark:bg-brand-500/10 rounded-2xl border border-brand-500/20">
                  <div className="flex items-center gap-2 text-xs font-semibold text-brand-600 dark:text-brand-400 mb-2">
                    <Tag className="w-4 h-4" /> Offers & Coupons
                  </div>

                  {appliedCoupon ? (
                    <div className="flex items-center justify-between bg-emerald-500/10 border border-emerald-500/30 p-2 rounded-xl text-xs text-emerald-600 dark:text-emerald-400">
                      <div className="flex items-center gap-1.5 font-medium">
                        <CheckCircle className="w-4 h-4" /> Code <span className="font-bold">{appliedCoupon.code}</span> applied! (Saved ₹{discount})
                      </div>
                      <button onClick={removeCoupon} className="text-xs underline text-slate-500 hover:text-slate-700">
                        Remove
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApply} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Try WELCOME50 or MOOD20"
                        value={inputCoupon}
                        onChange={(e) => setInputCoupon(e.target.value)}
                        className="flex-1 text-xs px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-brand-500"
                      />
                      <button
                        type="submit"
                        className="px-3 py-2 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-xs font-semibold transition"
                      >
                        Apply
                      </button>
                    </form>
                  )}

                  {couponError && <p className="text-[11px] text-red-500 mt-1">{couponError}</p>}
                </div>

                {/* Smart Free Delivery Upsell Banner */}
                {subtotal < 350 && subtotal > 0 && (
                  <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-300 font-bold flex items-center justify-between">
                    <span>💡 Add ₹{350 - subtotal} more to unlock FREE Delivery!</span>
                  </div>
                )}

                {/* AI Build My Meal Combo Builder */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-orange-500/20 space-y-3">
                  <div className="flex items-center space-x-2 text-xs font-black uppercase text-orange-600 dark:text-orange-400">
                    <ShoppingBag className="w-4 h-4" />
                    <span>AI Build My Meal Combo</span>
                  </div>
                  <p className="text-[11px] text-zinc-500 font-semibold">
                    Let Milo AI bundle starters, main, and drinks for your exact budget.
                  </p>
                  <button
                    onClick={async () => {
                      try {
                        const res = await fetch('/api/foods/combo-builder', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ budget: 400, cuisine: 'Indian', guests: 2 })
                        });
                        const data = await res.json();
                        if (data.items) {
                          data.items.forEach(it => {
                            addToCart({ id: `combo-${Date.now()}-${it.name}`, name: it.name, price: it.price, quantity: it.qty });
                          });
                          alert(`AI Combo Meal "${data.combo_name}" added to cart! 🍽️`);
                        }
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    className="w-full py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider shadow-md"
                  >
                    Generate ₹400 AI Chef Combo
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Footer Bill Breakdown */}
          {cartItems.length > 0 && (
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 space-y-2">
              <div className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex justify-between">
                  <span>Item Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>{deliveryFee === 0 ? <span className="text-emerald-500 font-semibold">FREE</span> : `₹${deliveryFee}`}</span>
                </div>
                <div className="flex justify-between">
                  <span>Platform & Govt Taxes (5%)</span>
                  <span>₹{taxes + platformFee}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                    <span>Coupon Discount</span>
                    <span>-₹{discount}</span>
                  </div>
                )}

                <div className="flex justify-between items-center pt-2 border-t border-slate-200 dark:border-slate-800 text-sm font-bold text-slate-900 dark:text-white">
                  <span>To Pay</span>
                  <span className="text-lg text-brand-600 dark:text-brand-400">₹{grandTotal}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                disabled={isOrdering}
                className="w-full mt-2 py-3 bg-gradient-to-r from-brand-500 to-amber-500 hover:from-brand-600 hover:to-amber-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-brand-500/25 transition disabled:opacity-50"
              >
                {isOrdering ? 'Processing Order...' : <>Proceed to Pay & Track <ArrowRight className="w-4 h-4" /></>}
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
