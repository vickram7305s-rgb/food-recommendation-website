import React, { useState } from 'react';
import { Sparkles, Users, DollarSign, Calendar, Utensils, CheckCircle2, Package, Calculator, Send, ShieldCheck } from 'lucide-react';

export default function CateringPlannerPage() {
  const [eventType, setEventType] = useState('Birthday Party');
  const [guestCount, setGuestCount] = useState(30);
  const [budgetPerHead, setBudgetPerHead] = useState(450);
  const [dietaryType, setDietaryType] = useState('60% Veg / 40% Non-Veg');
  const [loading, setLoading] = useState(false);

  const [cateringPackage, setCateringPackage] = useState({
    packageName: 'Royal Celebration Buffet Package',
    perHeadCost: 420,
    totalEstimate: 12600,
    welcomeDrinks: ['Fresh Mint Lime Cooler', 'Mango Passionfruit Fizz'],
    starters: ['Paneer Tikka Skewers (60 pcs)', 'Crispy Garlic Chicken Wings (40 pcs)', 'Veg Spring Rolls (60 pcs)'],
    mains: ['Butter Chicken Masala (8 kg)', 'Paneer Butter Masala (8 kg)', 'Dal Makhani (6 kg)'],
    breadsAndRice: ['Fluffy Jeera Basmati Rice (10 kg)', 'Butter Naan & Tandoori Roti (90 pcs)'],
    desserts: ['Hot Gulab Jamun with Ice Cream (60 pcs)', 'Belgian Chocolate Brownie Bites (30 pcs)'],
    portionEstimates: 'Food quantity scaled to feed 30-35 guests with 15% buffer surplus.'
  });

  const handleGenerateCatering = () => {
    setLoading(true);
    setTimeout(() => {
      const perHead = Math.min(budgetPerHead, 350 + Math.floor(guestCount * 2.5));
      const total = perHead * guestCount;

      setCateringPackage({
        packageName: `Custom ${eventType} Gourmet Buffet`,
        perHeadCost: perHead,
        totalEstimate: total,
        welcomeDrinks: ['Sparkling Citrus Fusion', 'Iced Hibiscus Berry Tea'],
        starters: ['Truffle Mushroom Bruschetta', 'Signature Herb Chicken Tikka', 'Crispy Corn Salt & Pepper'],
        mains: ['Chef Specal Gourmet Curry', 'Paneer Lababdar', 'Slow-Cooked Dal Tadka'],
        breadsAndRice: ['Dum Biryani Special', 'Assorted Artisan Naan Basket'],
        desserts: ['Classic Rasmalai & Belgian Waffles'],
        portionEstimates: `Calculated exact portions for ${guestCount} guests + 10% complimentary surplus.`
      });
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-bold uppercase tracking-wider">
          <Package className="w-4 h-4" />
          <span>AI Party & Event Bulk Catering</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-zinc-100">
          AI Event Catering Planner
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
          Plan complete food menus for birthdays, corporate events, and family get-togethers with exact portion scaling and per-head cost optimization.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Event Customizer */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6">
            <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100 flex items-center space-x-2">
              <Calculator className="w-5 h-5 text-brand-500" />
              <span>Event Customizer</span>
            </h3>

            {/* Event Type */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Event Occasion</label>
              <div className="grid grid-cols-2 gap-2">
                {['Birthday Party', 'Corporate Lunch', 'Wedding / Gala', 'Family Function'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setEventType(type)}
                    className={`p-3 rounded-2xl text-xs font-bold text-left transition-all ${
                      eventType === type
                        ? 'bg-brand-500 text-white shadow-md'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    🎉 {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Guest Count */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-zinc-700 dark:text-zinc-300">Expected Guests</span>
                <span className="text-brand-500">{guestCount} People</span>
              </div>
              <input
                type="range"
                min="10"
                max="250"
                step="5"
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
                className="w-full accent-brand-500"
              />
            </div>

            {/* Target Budget Per Head */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-zinc-700 dark:text-zinc-300">Target Budget Per Head</span>
                <span className="text-emerald-500">₹{budgetPerHead} / plate</span>
              </div>
              <input
                type="range"
                min="200"
                max="1200"
                step="50"
                value={budgetPerHead}
                onChange={(e) => setBudgetPerHead(Number(e.target.value))}
                className="w-full accent-emerald-500"
              />
            </div>

            {/* Dietary Preference */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Dietary Ratio</label>
              <select
                value={dietaryType}
                onChange={(e) => setDietaryType(e.target.value)}
                className="w-full p-3 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-bold"
              >
                <option value="100% Pure Veg">100% Pure Vegetarian 🟢</option>
                <option value="60% Veg / 40% Non-Veg">60% Veg / 40% Non-Veg 🔴</option>
                <option value="50% Veg / 50% Non-Veg">50% Veg / 50% Non-Veg 🔴</option>
                <option value="100% Vegan & Gluten Free">100% Vegan & Gluten Free 🌱</option>
              </select>
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerateCatering}
              disabled={loading}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-brand-500 via-amber-500 to-orange-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-brand-500/25 flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>AI Scaling Menu Portions...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-200" />
                  <span>Generate Custom Catering Package</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Package Display */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6 border border-brand-500/20">
            
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
              <div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-bold uppercase tracking-wider">
                  {eventType} Package
                </span>
                <h2 className="text-2xl font-black text-zinc-900 dark:text-white mt-1">
                  {cateringPackage.packageName}
                </h2>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">Total Package Estimate</span>
                <p className="text-2xl font-black font-mono text-brand-500">₹{cateringPackage.totalEstimate.toLocaleString()}</p>
                <span className="text-[11px] text-zinc-500 font-bold">₹{cateringPackage.perHeadCost}/head • {guestCount} guests</span>
              </div>
            </div>

            {/* Portion surplus banner */}
            <div className="p-3.5 rounded-2xl bg-amber-500/10 text-amber-800 dark:text-amber-300 text-xs font-semibold flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-amber-500 flex-shrink-0" />
              <span>{cateringPackage.portionEstimates}</span>
            </div>

            {/* Categorized Dishes */}
            <div className="space-y-4">
              
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Welcome Drinks & Refreshments</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {cateringPackage.welcomeDrinks.map((item, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 text-xs text-zinc-800 dark:text-zinc-200 flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Starters & Appetizers</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {cateringPackage.starters.map((item, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 text-xs text-zinc-800 dark:text-zinc-200 flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Main Course & Breads</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[...cateringPackage.mains, ...cateringPackage.breadsAndRice].map((item, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 text-xs text-zinc-800 dark:text-zinc-200 flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Gourmet Desserts</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {cateringPackage.desserts.map((item, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 text-xs text-zinc-800 dark:text-zinc-200 flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Request Quote Button */}
            <button
              onClick={() => alert(`Catering Quote Request for ${guestCount} guests (₹${cateringPackage.totalEstimate}) submitted! Our executive will call you shortly.`)}
              className="w-full py-4 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-brand-500/25 flex items-center justify-center space-x-2"
            >
              <Send className="w-4 h-4" />
              <span>Book Catering Package & Reserve Date</span>
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}
