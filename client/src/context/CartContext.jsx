import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('mood2food_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [restaurant, setRestaurant] = useState(() => {
    try {
      const saved = localStorage.getItem('mood2food_cart_restaurant');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');

  useEffect(() => {
    localStorage.setItem('mood2food_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('mood2food_cart_restaurant', JSON.stringify(restaurant));
  }, [restaurant]);

  const addToCart = (foodItem, restaurantInfo = null, customization = {}) => {
    const rId = restaurantInfo?.id || foodItem.restaurant_id || 'rest-1';
    const rName = restaurantInfo?.name || 'Local Restaurant';

    // Verify same restaurant check
    if (restaurant && restaurant.id !== rId && cartItems.length > 0) {
      if (!window.confirm(`Your cart contains items from ${restaurant.name}. Clear cart and add items from ${rName}?`)) {
        return false;
      }
      setCartItems([]);
    }

    setRestaurant({ id: rId, name: rName });

    setCartItems(prev => {
      const itemKey = `${foodItem.id}_${customization.spiceLevel || 'Medium'}_${(customization.addOns || []).join('-')}`;
      const existingIndex = prev.findIndex(item => item.itemKey === itemKey);

      if (existingIndex > -1) {
        const copy = [...prev];
        copy[existingIndex].quantity += customization.quantity || 1;
        return copy;
      }

      return [
        ...prev,
        {
          itemKey,
          foodId: foodItem.id,
          name: foodItem.name,
          price: foodItem.price || foodItem.calories || 250, // default numerical price fallback if price string
          image_url: foodItem.image_url,
          vegetarian: foodItem.vegetarian,
          spiceLevel: customization.spiceLevel || 'Medium',
          addOns: customization.addOns || [],
          specialInstructions: customization.specialInstructions || '',
          quantity: customization.quantity || 1
        }
      ];
    });

    setIsCartOpen(true);
    return true;
  };

  const removeFromCart = (itemKey) => {
    setCartItems(prev => {
      const updated = prev.filter(item => item.itemKey !== itemKey);
      if (updated.length === 0) setRestaurant(null);
      return updated;
    });
  };

  const updateQuantity = (itemKey, delta) => {
    setCartItems(prev => {
      return prev.map(item => {
        if (item.itemKey === itemKey) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean);
    });
  };

  const clearCart = () => {
    setCartItems([]);
    setRestaurant(null);
    setAppliedCoupon(null);
  };

  const applyCoupon = async (code) => {
    setCouponError('');
    const clean = (code || '').trim().toUpperCase();
    if (!clean) return;

    if (clean === 'FIRSTORDER' || clean === 'WELCOME50' || clean === 'MOOD20') {
      const percent = clean === 'WELCOME50' ? 50 : 20;
      setAppliedCoupon({ code: clean, percent, maxDiscount: 100 });
      return true;
    } else {
      setCouponError('Invalid promo code. Try WELCOME50 or MOOD20');
      return false;
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponError('');
  };

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => {
    const rawPrice = typeof item.price === 'number' ? item.price : parseFloat(String(item.price).replace(/[^0-9.]/g, '')) || 220;
    const addOnsTotal = (item.addOns || []).length * 30;
    return acc + (rawPrice + addOnsTotal) * item.quantity;
  }, 0);

  const deliveryFee = subtotal > 500 || subtotal === 0 ? 0 : 35;
  const platformFee = subtotal > 0 ? 5 : 0;
  const taxes = Math.round(subtotal * 0.05);

  let discount = 0;
  if (appliedCoupon && subtotal > 0) {
    discount = Math.min(Math.round((subtotal * appliedCoupon.percent) / 100), appliedCoupon.maxDiscount || 100);
  }

  const grandTotal = Math.max(0, subtotal + deliveryFee + platformFee + taxes - discount);

  return (
    <CartContext.Provider value={{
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
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
