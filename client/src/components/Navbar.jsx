import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { 
  UtensilsCrossed, Sun, Moon, LogOut, ShoppingBag, ChevronDown, Sparkles, 
  Mic, Compass, Camera, ShieldAlert, Cpu, Activity, Utensils, Users, 
  Calendar, Award, Repeat, Eye, Bike, Store, Shield, CheckCircle2, Clock, Flame, Gift, Wine, Wallet, Gavel, Music
} from 'lucide-react';
import AccessibilityBar from './AccessibilityBar';
import MoodVoiceAssistant from './MoodVoiceAssistant';
import MoodWalletModal from './MoodWalletModal';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  const { cartItems, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [featuresDropdownOpen, setFeaturesDropdownOpen] = useState(false);
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const [isWalletOpen, setIsWalletOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setFeaturesDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close dropdown on route change
  useEffect(() => {
    setFeaturesDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const primaryLinks = [
    { name: 'Home', path: '/' },
    { name: 'Restaurants', path: '/restaurants' },
    { name: 'Smart Swipe', path: '/food-swipe' },
    { name: 'Bookings', path: '/my-bookings' },
    { name: 'Group Tribe', path: '/group-dining' }
  ];

  const featureCategories = [
    {
      title: '🤖 AI & Smart Tools',
      items: [
        { name: 'AI Mood Camera Vision', path: '/mood-vision', icon: Camera, desc: 'Facial emotion & dish scanner' },
        { name: 'Voice Assistant', path: '/voice-assistant', icon: Mic, desc: 'Speak to order food' },
        { name: 'Allergen AI Scanner', path: '/allergen-scanner', icon: ShieldAlert, desc: 'Safety ingredient analysis' },
        { name: 'Health & Nutrition', path: '/health-tracker', icon: Activity, desc: 'Track calories & macros' },
        { name: 'Food DNA Engine', path: '/food-dna', icon: Cpu, desc: 'Personal taste profiling' },
        { name: 'AI Recipe Generator', path: '/recipes', icon: Utensils, desc: 'Cook from home fridge' }
      ]
    },
    {
      title: '🎬 Immersive Dining',
      items: [
        { name: 'Chef Food Auction', path: '/food-auction', icon: Gavel, desc: 'Flash live food bidding' },
        { name: 'Dining Soundscapes', path: '/ambiance-soundscapes', icon: Music, desc: 'Ambient audio & lighting' },
        { name: 'Food Battle Arena', path: '/food-battle', icon: Flame, desc: 'Knockout dish tournament' },
        { name: 'AI Mystery Box', path: '/mystery-box', icon: Gift, desc: 'Surprise meal unboxing' },
        { name: 'Beverage Pairing', path: '/beverage-pairing', icon: Wine, desc: 'Mixology & food pairing' },
        { name: 'AR 3D Dishes', path: '/ar-dining', icon: Eye, desc: 'Preview food in 3D' },
        { name: 'Route Map Planner', path: '/route-planner', icon: Compass, desc: 'Source to Destination directions' },
        { name: 'Live Kitchen Cam', path: '/kitchen-live', icon: Camera, desc: 'Watch your food cooked live' },
        { name: 'Live Waitlist', path: '/waitlist', icon: Clock, desc: 'Queue before arrival' },
        { name: 'Hidden Gems', path: '/hidden-gems', icon: Compass, desc: 'Secret local food spots' }
      ]
    },
    {
      title: '🎉 Services & Rewards',
      items: [
        { name: 'Foodie Streak Badges', path: '/foodie-badges', icon: Award, desc: 'XP level & dining streaks' },
        { name: 'Group Bill Splitter', path: '/group-order', icon: Users, desc: 'Split orders with friends' },
        { name: 'Catering Planner', path: '/catering', icon: Calendar, desc: 'Bulk party & office meals' },
        { name: 'Loyalty Rewards', path: '/loyalty-rewards', icon: Award, desc: 'Points & cashback badges' },
        { name: 'Meal Subscriptions', path: '/meal-subscription', icon: Repeat, desc: 'Weekly auto-delivered plans' }
      ]
    }
  ];

  // Portals
  const portalLinks = [
    { name: 'Driver Hub', path: '/delivery-dashboard', icon: Bike },
    ...(user && user.role === 'owner' ? [{ name: 'Owner Portal', path: '/owner-dashboard', icon: Store }] : []),
    ...(user && user.role === 'admin' ? [{ name: 'Admin Dashboard', path: '/admin', icon: Shield }] : [])
  ];

  const allLinksMobile = [
    ...primaryLinks,
    ...featureCategories.flatMap(c => c.items.map(i => ({ name: i.name, path: i.path }))),
    ...portalLinks
  ];

  return (
    <nav className="sticky top-0 z-40 glass-panel border-b border-orange-200/40 dark:border-zinc-800 transition-all bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center space-x-2.5 group shrink-0">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-orange-500 via-amber-500 to-rose-500 flex items-center justify-center text-white shadow-lg shadow-orange-500/30 group-hover:scale-105 transition-transform">
              <UtensilsCrossed className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-xl font-black bg-gradient-to-r from-orange-600 via-rose-500 to-amber-500 bg-clip-text text-transparent">
                  Mood2Food
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300 font-bold uppercase tracking-wider">
                  AI + Food
                </span>
              </div>
              <p className="text-[9px] tracking-tight text-zinc-500 dark:text-zinc-400 font-medium">
                Your Mood. Your Taste. Your Food.
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1">
            {primaryLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-brand-500 text-white shadow-md shadow-brand-500/25'
                      : 'text-zinc-700 dark:text-zinc-300 hover:bg-orange-100/50 dark:hover:bg-zinc-800/60'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            {/* Features Mega Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setFeaturesDropdownOpen(!featuresDropdownOpen)}
                className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  featuresDropdownOpen 
                    ? 'bg-orange-100 text-orange-700 dark:bg-zinc-800 dark:text-orange-400' 
                    : 'text-zinc-700 dark:text-zinc-300 hover:bg-orange-100/50 dark:hover:bg-zinc-800/60'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                <span>AI & Dining Hub</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${featuresDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {featuresDropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[720px] rounded-3xl bg-white dark:bg-zinc-900 shadow-2xl border border-orange-200/50 dark:border-zinc-800 p-6 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="grid grid-cols-3 gap-6">
                    {featureCategories.map((cat, idx) => (
                      <div key={idx} className="space-y-3">
                        <div className="text-[11px] font-black text-orange-600 dark:text-orange-400 uppercase tracking-wider pb-1 border-b border-zinc-100 dark:border-zinc-800">
                          {cat.title}
                        </div>
                        <div className="space-y-1">
                          {cat.items.map((item) => {
                            const IconComponent = item.icon;
                            return (
                              <Link
                                key={item.path}
                                to={item.path}
                                className="flex items-start space-x-2.5 p-2 rounded-xl hover:bg-orange-50 dark:hover:bg-zinc-800/70 transition group"
                              >
                                <div className="p-1.5 rounded-lg bg-orange-100/60 dark:bg-zinc-800 text-orange-600 dark:text-orange-400 group-hover:scale-110 transition-transform">
                                  <IconComponent className="w-4 h-4" />
                                </div>
                                <div>
                                  <div className="text-xs font-bold text-zinc-800 dark:text-zinc-200 group-hover:text-orange-600 dark:group-hover:text-orange-400">
                                    {item.name}
                                  </div>
                                  <div className="text-[10px] text-zinc-500 dark:text-zinc-400 line-clamp-1">
                                    {item.desc}
                                  </div>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Dropdown Footer: Portals */}
                  <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                    <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
                      Partner & Staff Portals:
                    </span>
                    <div className="flex items-center space-x-2">
                      {portalLinks.map((p) => {
                        const IconComponent = p.icon;
                        return (
                          <Link
                            key={p.path}
                            to={p.path}
                            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-orange-100 dark:hover:bg-zinc-700 text-xs font-semibold text-zinc-700 dark:text-zinc-300 transition"
                          >
                            <IconComponent className="w-3.5 h-3.5 text-orange-500" />
                            <span>{p.name}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Actions: Cart, Voice AI, Theme, Accessibility & User Auth */}
          <div className="hidden md:flex items-center space-x-3 shrink-0">
            <AccessibilityBar />

            {/* MoodWallet Trigger Button */}
            <button
              onClick={() => setIsWalletOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-400 font-extrabold text-xs hover:bg-amber-500/25 transition flex items-center space-x-1.5"
              title="Open Mood Cash Wallet"
            >
              <Wallet className="w-4 h-4 text-amber-500" />
              <span>₹350 Wallet</span>
            </button>

            {/* MoodVoice AI Button */}
            <button
              onClick={() => setIsVoiceOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 text-white font-extrabold text-xs shadow-md shadow-orange-500/20 hover:opacity-95 transition flex items-center space-x-1.5 animate-pulse"
              title="Speak with MoodVoice AI"
            >
              <Mic className="w-4 h-4" />
              <span>Voice AI</span>
            </button>

            {/* Cart Trigger Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-xl bg-orange-50 dark:bg-zinc-800 text-brand-600 dark:text-brand-400 hover:bg-orange-100 dark:hover:bg-zinc-700 transition"
              title="Open Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-brand-500 text-white text-[10px] font-black flex items-center justify-center border-2 border-white dark:border-zinc-900 animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={toggleDarkMode}
              className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:text-brand-500 transition-colors"
              title="Toggle theme"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>

            {user ? (
              <div className="flex items-center space-x-3 pl-2 border-l border-zinc-200 dark:border-zinc-800">
                <Link
                  to="/profile"
                  className="flex items-center space-x-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-brand-500"
                >
                  <div className="w-9 h-9 rounded-full bg-brand-100 dark:bg-brand-900/40 text-brand-600 dark:text-brand-400 flex items-center justify-center font-bold shadow-inner">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden lg:inline font-semibold">{user.name}</span>
                </Link>
                <button
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  className="p-2 text-zinc-400 hover:text-red-500 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:text-brand-500"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 shadow-md shadow-brand-500/20 transition-all"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-xl bg-orange-50 dark:bg-zinc-800 text-brand-600 dark:text-brand-400"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-brand-500 text-white text-[9px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-700 dark:text-zinc-300 focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden max-h-[80vh] overflow-y-auto px-4 pt-2 pb-6 space-y-2 border-t border-zinc-200 dark:border-zinc-800 glass-panel">
          {allLinksMobile.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-base font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-brand-50 dark:hover:bg-zinc-800"
            >
              {link.name}
            </Link>
          ))}
          {!user ? (
            <div className="pt-4 flex flex-col space-y-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 text-center font-semibold text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-700 rounded-xl"
              >
                Log In
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 text-center font-semibold text-white bg-brand-500 rounded-xl shadow-md"
              >
                Get Started
              </Link>
            </div>
          ) : (
            <button
              onClick={() => {
                logout();
                setMobileMenuOpen(false);
                navigate('/');
              }}
              className="w-full mt-4 py-2.5 text-center font-semibold text-red-500 bg-red-50 dark:bg-red-950/30 rounded-xl"
            >
              Log Out
            </button>
          )}
        </div>
      )}

      {/* MoodVoice AI Modal Assistant */}
      <MoodVoiceAssistant isOpen={isVoiceOpen} onClose={() => setIsVoiceOpen(false)} />

      {/* Mood Wallet Rewards Modal */}
      {isWalletOpen && (
        <MoodWalletModal onClose={() => setIsWalletOpen(false)} />
      )}
    </nav>
  );
}

// Helper icon component for Waitlist
function ClockIcon(props) {
  return (
    <svg className={props.className || 'w-4 h-4'} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" strokeWidth="2" />
      <polyline points="12 6 12 12 16 14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

