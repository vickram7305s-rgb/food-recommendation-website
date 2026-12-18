import React, { useState } from 'react';
import { Wine, Sparkles, GlassWater, Flame, Plus, CheckCircle2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CocktailPairingPage() {
  const { addToCart } = useCart();
  const [selectedFoodCategory, setSelectedFoodCategory] = useState('spicy');

  const pairingDatabase = {
    spicy: {
      categoryName: '🔥 Spicy & Savory Meals (Biryani, Tacos, Curries)',
      pairedDrink: {
        name: 'Passionfruit Mango Cooler',
        type: 'Craft Mocktail',
        price: 180,
        image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400',
        glass: 'Highball Glass',
        ice: 'Crushed Ice',
        garnish: 'Fresh Mint & Passionfruit Wheel',
        matchReason: 'Tropical sweetness balances capsaicin heat, cleansing the palate between bites.',
        ingredients: ['Fresh Passionfruit Juice', 'Mango Nectar', 'Sparkling Soda Water', 'Kaffir Lime Syrup', 'Mint Leaves']
      }
    },
    pasta: {
      categoryName: '🧀 Rich Creamy Pasta & Truffle Pizza',
      pairedDrink: {
        name: 'Sparkling Rosemary Citrus Fizz',
        type: 'Artisanal Soda',
        price: 210,
        image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400',
        glass: 'Chilled Coupe Glass',
        ice: 'Single Ice Sphere',
        garnish: 'Charred Rosemary Sprig',
        matchReason: 'Crisp effervescence and citrus acidity cut through rich cheese and heavy truffle cream.',
        ingredients: ['Blood Orange Juice', 'Rosemary Simple Syrup', 'Perrier Mineral Water', 'Lemon Zest']
      }
    },
    sushi: {
      categoryName: '🍣 Fresh Sushi, Ramen & Poke Bowls',
      pairedDrink: {
        name: 'Kyoto Yuzu Matcha Spritz',
        type: 'Matcha Infusion',
        price: 240,
        image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=400',
        glass: 'Japanese Highball',
        ice: 'Clear Hand-cut Cube',
        garnish: 'Dried Yuzu Peel',
        matchReason: 'Earthy green tea tannins and bright Japanese citrus elevate fresh umami seafood flavors.',
        ingredients: ['Ceremonial Grade Matcha', 'Yuzu Extract', 'Sparkling Tonic Water', 'Agave Nectar']
      }
    },
    burger: {
      categoryName: '🍔 Gourmet Burgers & Crispy Fries',
      pairedDrink: {
        name: 'Smoked Vanilla Cherry Stout',
        type: 'Craft Brew',
        price: 220,
        image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400',
        glass: 'Pint Tankard',
        ice: 'None (Chilled)',
        garnish: 'Luxardo Maraschino Cherry',
        matchReason: 'Deep roasted malt and dark cherry notes complement charbroiled beef brisket notes.',
        ingredients: ['Roasted Malt Brew', 'Dark Cherry Reduction', 'Madagascar Vanilla Bean']
      }
    },
    dessert: {
      categoryName: '🍰 Rich Chocolate & Sweet Desserts',
      pairedDrink: {
        name: 'Cold Brew Espresso Martini Mocktail',
        type: 'Espresso Speciality',
        price: 250,
        image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400',
        glass: 'Martini Glass',
        ice: 'Shoken Double Shake',
        garnish: '3 Whole Roasted Coffee Beans',
        matchReason: 'Bold espresso bitterness contrasts rich chocolate ganache sweetness.',
        ingredients: ['Single Origin Nitro Cold Brew', 'Dark Cocoa Syrup', 'Frothed Oat Milk Foam']
      }
    }
  };

  const currentPairing = pairingDatabase[selectedFoodCategory].pairedDrink;

  const handleAddDrinkToCart = () => {
    addToCart({
      id: `drink-${selectedFoodCategory}`,
      name: currentPairing.name,
      price: currentPairing.price,
      image_url: currentPairing.image,
      quantity: 1
    });
    alert(`Added ${currentPairing.name} (₹${currentPairing.price}) to your cart!`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-amber-600 via-rose-600 to-purple-600 text-white shadow-2xl relative overflow-hidden space-y-3">
        <div className="absolute top-0 right-0 p-8 opacity-15 pointer-events-none">
          <Wine className="w-56 h-56 text-white" />
        </div>
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-black uppercase tracking-wider">
          <GlassWater className="w-4 h-4 animate-bounce" />
          <span>Intelligent Flavor Pairing Engine</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">Beverage & Mixology Pairing Bar</h1>
        <p className="text-sm sm:text-base font-semibold text-zinc-100 max-w-2xl">
          Elevate your meal! AI Chef Milo pairs your food selection with artisanal mocktails, craft brews, and specialty infusions designed to contrast and complement flavor notes.
        </p>
      </div>

      {/* Food Selection Bar */}
      <div className="space-y-3">
        <label className="text-xs font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Step 1: Select Your Meal Category
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {Object.entries(pairingDatabase).map(([key, data]) => {
            const isActive = selectedFoodCategory === key;
            return (
              <button
                key={key}
                onClick={() => setSelectedFoodCategory(key)}
                className={`p-4 rounded-2xl text-xs font-black transition border text-left flex flex-col justify-between space-y-2 ${
                  isActive
                    ? 'bg-orange-500 text-white border-orange-600 shadow-xl scale-105'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-orange-400'
                }`}
              >
                <span>{data.categoryName.split('(')[0]}</span>
                {isActive && <CheckCircle2 className="w-4 h-4 text-white self-end" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Paired Drink Card */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        
        {/* Drink Image Card */}
        <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-500/30 group">
          <img
            src={currentPairing.image}
            alt={currentPairing.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
          
          <div className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-amber-500 text-zinc-950 font-black text-xs uppercase shadow-md">
            {currentPairing.type}
          </div>

          <div className="absolute bottom-6 inset-x-6 text-white space-y-1">
            <h3 className="text-3xl font-black">{currentPairing.name}</h3>
            <p className="text-sm font-bold text-amber-300 font-mono">₹{currentPairing.price}</p>
          </div>
        </div>

        {/* Pairing Analysis Card */}
        <div className="glass-card p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl space-y-6">
          
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-orange-600 dark:text-orange-400">
              💡 Chef Milo's Sommelier Pairing Notes
            </span>
            <h3 className="text-2xl font-black text-zinc-900 dark:text-white mt-1">
              Why this drink matches {pairingDatabase[selectedFoodCategory].categoryName.split('(')[0]}
            </h3>
            <p className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 mt-2 leading-relaxed bg-orange-500/10 p-4 rounded-2xl border border-orange-500/20">
              "{currentPairing.matchReason}"
            </p>
          </div>

          {/* Drink Specs Grid */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700">
              <span className="text-[10px] font-black uppercase text-zinc-400">Serving Glassware</span>
              <p className="font-bold text-zinc-900 dark:text-white mt-0.5">{currentPairing.glass}</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700">
              <span className="text-[10px] font-black uppercase text-zinc-400">Garnish & Ice</span>
              <p className="font-bold text-zinc-900 dark:text-white mt-0.5">{currentPairing.garnish}</p>
            </div>
          </div>

          {/* Ingredients */}
          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Artisanal Ingredients
            </h4>
            <div className="flex flex-wrap gap-2">
              {currentPairing.ingredients.map((ing, idx) => (
                <span key={idx} className="px-3 py-1 rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-bold border border-amber-500/20">
                  ✨ {ing}
                </span>
              ))}
            </div>
          </div>

          {/* Add to Cart CTA */}
          <button
            onClick={handleAddDrinkToCart}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white font-black text-sm uppercase tracking-wider shadow-xl hover:opacity-95 transition flex items-center justify-center space-x-2"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Add {currentPairing.name} to Cart (₹{currentPairing.price})</span>
          </button>

        </div>

      </div>

    </div>
  );
}
