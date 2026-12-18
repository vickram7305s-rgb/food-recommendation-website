import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Search, MapPin, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function BottomNav() {
  const { cartItems, setIsCartOpen } = useCart();
  const itemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 px-4 py-2 flex items-center justify-around shadow-2xl">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 text-[10px] font-bold transition ${
            isActive ? 'text-brand-500' : 'text-slate-400 dark:text-slate-500'
          }`
        }
      >
        <Home className="w-5 h-5" />
        <span>Home</span>
      </NavLink>

      <NavLink
        to="/restaurants"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 text-[10px] font-bold transition ${
            isActive ? 'text-brand-500' : 'text-slate-400 dark:text-slate-500'
          }`
        }
      >
        <Search className="w-5 h-5" />
        <span>Discover</span>
      </NavLink>

      <NavLink
        to="/restaurants?view=map"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 text-[10px] font-bold transition ${
            isActive ? 'text-brand-500' : 'text-slate-400 dark:text-slate-500'
          }`
        }
      >
        <MapPin className="w-5 h-5" />
        <span>Map</span>
      </NavLink>

      <button
        onClick={() => setIsCartOpen(true)}
        className="flex flex-col items-center gap-1 text-[10px] font-bold text-slate-400 dark:text-slate-500 hover:text-brand-500 relative"
      >
        <div className="relative">
          <ShoppingBag className="w-5 h-5" />
          {itemCount > 0 && (
            <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full bg-brand-500 text-white text-[9px] font-black flex items-center justify-center animate-pulse">
              {itemCount}
            </span>
          )}
        </div>
        <span>Cart</span>
      </button>

      <NavLink
        to="/profile"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 text-[10px] font-bold transition ${
            isActive ? 'text-brand-500' : 'text-slate-400 dark:text-slate-500'
          }`
        }
      >
        <User className="w-5 h-5" />
        <span>Profile</span>
      </NavLink>
    </div>
  );
}
