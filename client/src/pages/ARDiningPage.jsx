import React, { useState } from 'react';
import { Eye, Box, Sparkles, Layers, RotateCcw, Maximize2, ShieldCheck, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ARDiningPage() {
  const { addToCart } = useCart();
  const [selectedDish, setSelectedDish] = useState('d1');
  const [viewMode, setViewMode] = useState('3d'); // '3d' | 'layers' | 'table'
  const [rotationAngle, setRotationAngle] = useState(0);

  const dishes = [
    {
      id: 'd1',
      name: 'Truffle Mushroom Cream Risotto',
      price: 18.99,
      calories: 580,
      size: 'Regular Plate (350g)',
      layers: ['Fresh Black Truffle Oil', 'Shaved Aged Parmesan', 'Wild Forest Mushrooms', 'Arborio Risotto Rice'],
      image: 'https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'd2',
      name: 'Artisan Wood-Fired Pepperoni Pizza',
      price: 21.50,
      calories: 840,
      size: '12 Inch Medium (8 Slices)',
      layers: ['Fresh Basil Leaves', 'Crispy Pepperoni Slices', 'Melted Buffalo Mozzarella', 'Slow-Cooked San Marzano Tomato Sauce'],
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const currentDish = dishes.find(d => d.id === selectedDish) || dishes[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-bold uppercase tracking-wider">
          <Eye className="w-4 h-4" />
          <span>Interactive 3D & AR Vision</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-zinc-100">
          AR 3D Food & Portion Inspector
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
          Inspect 3D dish dimensions, explode ingredient layers, and preview dish scale on your dining table before ordering.
        </p>
      </div>

      {/* Main AR Visualizer Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: 3D Viewport Box */}
        <div className="lg:col-span-7 space-y-4">
          <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6 relative overflow-hidden border border-cyan-500/30 text-center bg-zinc-950 text-white shadow-2xl">
            
            {/* Control Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4 text-xs font-bold">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
                <span className="text-cyan-400 uppercase tracking-wider">3D Real-time Visualizer</span>
              </div>

              <div className="flex bg-zinc-900 p-1 rounded-xl">
                <button
                  onClick={() => setViewMode('3d')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold ${viewMode === '3d' ? 'bg-cyan-500 text-white' : 'text-zinc-400'}`}
                >
                  3D Rotate
                </button>
                <button
                  onClick={() => setViewMode('layers')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold ${viewMode === 'layers' ? 'bg-cyan-500 text-white' : 'text-zinc-400'}`}
                >
                  Explode Layers
                </button>
              </div>
            </div>

            {/* Simulated 3D Model Display Canvas */}
            <div className="relative h-80 flex items-center justify-center overflow-hidden">
              <div
                className="transition-transform duration-500 transform-gpu"
                style={{ transform: `rotateY(${rotationAngle}deg) scale(${viewMode === 'layers' ? 1.05 : 1})` }}
              >
                <img
                  src={currentDish.image}
                  alt={currentDish.name}
                  className="w-64 h-64 object-cover rounded-full shadow-2xl border-4 border-cyan-500/40"
                />
              </div>

              {/* 3D Grid Overlay */}
              <div className="absolute inset-0 pointer-events-none border border-cyan-500/10 rounded-2xl flex items-center justify-center">
                <div className="w-72 h-72 border border-dashed border-cyan-500/20 rounded-full animate-spin duration-1000" />
              </div>
            </div>

            {/* Rotation Slider */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs font-bold text-zinc-400">
                <span>3D View Angle</span>
                <span>{rotationAngle}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="360"
                value={rotationAngle}
                onChange={(e) => setRotationAngle(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

          </div>
        </div>

        {/* Right Column: Dish Details & Ingredient Layers */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6">
            
            {/* Dish Switcher */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">Select Dish to Inspect</label>
              <div className="grid grid-cols-2 gap-2">
                {dishes.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setSelectedDish(d.id)}
                    className={`p-3 rounded-2xl text-xs font-bold text-left transition-all ${
                      selectedDish === d.id
                        ? 'bg-cyan-500 text-white shadow-md'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    {d.name.split(' ')[0]} {d.name.split(' ')[1]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-black text-zinc-900 dark:text-white">{currentDish.name}</h3>
              <p className="text-xs text-cyan-600 dark:text-cyan-400 font-bold mt-0.5">Portion Scale: {currentDish.size}</p>
            </div>

            {/* Layers Breakdown */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center space-x-2">
                <Layers className="w-4 h-4 text-cyan-500" />
                <span>Exploded Ingredient Layers</span>
              </h4>
              <div className="space-y-2">
                {currentDish.layers.map((layer, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 text-xs font-semibold text-zinc-800 dark:text-zinc-200 border-l-4 border-l-cyan-500 flex justify-between">
                    <span>Layer {idx + 1}: {layer}</span>
                    <span className="text-[10px] text-zinc-400 font-mono">Verified</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                addToCart({ id: currentDish.id, name: currentDish.name, price: currentDish.price, image: currentDish.image, quantity: 1 });
                alert(`Added ${currentDish.name} to cart! 🛒`);
              }}
              className="w-full py-3.5 rounded-2xl bg-cyan-500 hover:bg-cyan-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/25 flex items-center justify-center space-x-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add Discovered Dish to Cart (${currentDish.price.toFixed(2)})</span>
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}
