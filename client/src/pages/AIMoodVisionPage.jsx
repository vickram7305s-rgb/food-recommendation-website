import React, { useState, useEffect, useRef } from 'react';
import { Camera, Sparkles, RefreshCw, CheckCircle2, ShieldAlert, Utensils, Zap, Flame, Heart, Play, Square, Award } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function AIMoodVisionPage() {
  const [activeTab, setActiveTab] = useState('mood'); // 'mood' | 'dish'
  const [isScanning, setIsScanning] = useState(false);
  const [streamActive, setStreamActive] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [selectedPreset, setSelectedPreset] = useState(null);
  const videoRef = useRef(null);
  const { addToCart } = useCart();

  // Simulated AI vision options for demo snapshot
  const moodPresets = [
    {
      emotion: 'Exhausted & Stressed',
      emoji: '😩',
      confidence: 96,
      indicators: ['Tired eye tension detected', 'Elevated cortisol facial stress', 'Needs comfort carbs'],
      recommendedFood: {
        id: 'mv-1',
        name: 'Truffle Creamy Mac & Cheese',
        restaurant: 'Gourmet Comfort Hub',
        price: 340,
        image: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=600&q=80',
        calories: '680 kcal',
        moodReason: 'High tryptophan and rich comforting textures to lower cortisol levels fast.'
      }
    },
    {
      emotion: 'Joyful & Adventurous',
      emoji: '🥳',
      confidence: 98,
      indicators: ['Wide smile symmetry', 'High energetic eye brightness', 'Dopamine craving'],
      recommendedFood: {
        id: 'mv-2',
        name: 'Spicy Dragon Sushi Roll',
        restaurant: 'Zenith Pan-Asian Bistro',
        price: 490,
        image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80',
        calories: '420 kcal',
        moodReason: 'Fiery sriracha and fresh salmon match your high dopamine energy.'
      }
    },
    {
      emotion: 'Focused & Gym Boost',
      emoji: '💪',
      confidence: 94,
      indicators: ['Alert facial posture', 'High focus gaze', 'Requires lean protein replenishment'],
      recommendedFood: {
        id: 'mv-3',
        name: 'Grilled Salmon Quinoa Power Bowl',
        restaurant: 'FitBites Healthy Kitchen',
        price: 420,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
        calories: '510 kcal',
        moodReason: 'Packed with 38g protein and Omega-3 for optimal mental clarity and muscle recovery.'
      }
    }
  ];

  const dishPresets = [
    {
      dishName: 'Authentic Italian Margherita Pizza',
      confidence: 99,
      image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=600&q=80',
      ingredients: ['San Marzano Tomatoes', 'Fresh Mozzarella', 'Organic Basil', 'Extra Virgin Olive Oil'],
      nutrition: { calories: '750 kcal', protein: '28g', carbs: '92g', fat: '24g' },
      allergens: ['Gluten', 'Dairy'],
      matchedFood: {
        id: 'mv-dish-1',
        name: 'Artisanal Margherita Woodfired Pizza',
        restaurant: 'Bella Italia Ristorante',
        price: 450,
        image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=600&q=80'
      }
    },
    {
      dishName: 'Fresh Japanese Ramen Bowl',
      confidence: 97,
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80',
      ingredients: ['Tonkotsu Broth', 'Chashu Pork', 'Ramen Noodles', 'Soft Boiled Egg', 'Nori Seaweed'],
      nutrition: { calories: '620 kcal', protein: '34g', carbs: '65g', fat: '22g' },
      allergens: ['Egg', 'Soy', 'Gluten'],
      matchedFood: {
        id: 'mv-dish-2',
        name: 'Smoky Pork Tonkotsu Ramen',
        restaurant: 'Tokyo Noodle House',
        price: 390,
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80'
      }
    }
  ];

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setStreamActive(true);
    } catch (err) {
      console.warn('Webcam permission not granted or unavailable, fallback mode active:', err);
      setStreamActive(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setStreamActive(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const triggerScan = () => {
    setIsScanning(true);
    setScanResult(null);

    setTimeout(() => {
      setIsScanning(false);
      if (activeTab === 'mood') {
        const randomPreset = moodPresets[Math.floor(Math.random() * moodPresets.length)];
        setScanResult(randomPreset);
      } else {
        const randomPreset = dishPresets[Math.floor(Math.random() * dishPresets.length)];
        setScanResult(randomPreset);
      }
    }, 2200);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-amber-50/40 to-white dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 text-zinc-800 dark:text-zinc-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-orange-500/20 to-amber-500/20 text-orange-600 dark:text-orange-400 font-extrabold text-xs tracking-wider uppercase border border-orange-500/30">
            <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
            <span>AI Computer Vision Engine v3.0</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight bg-gradient-to-r from-orange-600 via-rose-500 to-amber-500 bg-clip-text text-transparent">
            AI Mood Camera & Vision Scanner
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Scan your face to instantly detect your emotion and get medically curated mood food recommendations, or point your camera at any dish to extract ingredients, calories & recipes!
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex justify-center">
          <div className="p-1.5 rounded-2xl bg-zinc-200/70 dark:bg-zinc-800/80 backdrop-blur-md flex space-x-2 border border-zinc-300 dark:border-zinc-700">
            <button
              onClick={() => { setActiveTab('mood'); setScanResult(null); }}
              className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl font-extrabold text-sm transition-all ${
                activeTab === 'mood'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              <Camera className="w-4 h-4" />
              <span>Facial Mood Scanner</span>
            </button>
            <button
              onClick={() => { setActiveTab('dish'); setScanResult(null); }}
              className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl font-extrabold text-sm transition-all ${
                activeTab === 'dish'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              <Utensils className="w-4 h-4" />
              <span>Dish & Ingredient Scanner</span>
            </button>
          </div>
        </div>

        {/* Main Camera / Viewport Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Camera Viewport (Left) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-video rounded-3xl overflow-hidden bg-black shadow-2xl border-4 border-orange-500/20 group">
              {streamActive ? (
                <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full relative bg-zinc-900 flex flex-col items-center justify-center p-6 text-center">
                  <img
                    src={
                      activeTab === 'mood'
                        ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80'
                        : 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80'
                    }
                    alt="Demo Stream"
                    className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="relative z-10 space-y-3">
                    <div className="w-16 h-16 rounded-full bg-orange-500/30 backdrop-blur-md border border-orange-400/40 flex items-center justify-center mx-auto text-orange-400 animate-pulse">
                      <Camera className="w-8 h-8" />
                    </div>
                    <p className="text-xs text-orange-200 uppercase font-bold tracking-widest">
                      {activeTab === 'mood' ? 'Facial Biometric Stream Ready' : 'Object & Ingredient Vision Engine'}
                    </p>
                  </div>
                </div>
              )}

              {/* Scanning Overlay Animation */}
              {isScanning && (
                <div className="absolute inset-0 bg-orange-950/40 backdrop-blur-[2px] flex flex-col items-center justify-center z-20 space-y-4">
                  <div className="w-64 h-64 border-2 border-dashed border-orange-400 rounded-3xl animate-spin relative flex items-center justify-center">
                    <div className="w-48 h-48 border-2 border-amber-300 rounded-2xl animate-ping" />
                  </div>
                  <div className="w-full bg-gradient-to-r from-transparent via-orange-400 to-transparent h-1 animate-pulse" />
                  <p className="text-white font-extrabold text-sm tracking-wide bg-black/60 px-4 py-1.5 rounded-full border border-orange-500/40">
                    ⚡ Analyzing neural facial features & bio-signals...
                  </p>
                </div>
              )}

              {/* Viewport Frame Brackets */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-orange-500 rounded-tl-xl pointer-events-none" />
              <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-orange-500 rounded-tr-xl pointer-events-none" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-orange-500 rounded-bl-xl pointer-events-none" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-orange-500 rounded-br-xl pointer-events-none" />
            </div>

            {/* Controls Bar */}
            <div className="flex items-center justify-between gap-4 bg-white dark:bg-zinc-900 p-4 rounded-2xl shadow-md border border-orange-100 dark:border-zinc-800">
              {!streamActive ? (
                <button
                  onClick={startCamera}
                  className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 font-bold text-xs transition"
                >
                  <Play className="w-4 h-4 text-green-500" />
                  <span>Turn On Live Webcam</span>
                </button>
              ) : (
                <button
                  onClick={stopCamera}
                  className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-red-100 dark:bg-red-950/40 text-red-600 dark:text-red-400 font-bold text-xs hover:bg-red-200 transition"
                >
                  <Square className="w-4 h-4 fill-current" />
                  <span>Stop Live Stream</span>
                </button>
              )}

              <button
                onClick={triggerScan}
                disabled={isScanning}
                className="flex-1 flex items-center justify-center space-x-2 py-3 px-6 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 text-white font-black text-sm shadow-lg shadow-orange-500/25 hover:scale-[1.02] transition active:scale-95 disabled:opacity-50"
              >
                {isScanning ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Processing Scan...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>{activeTab === 'mood' ? 'Analyze Facial Mood' : 'Scan Dish & Ingredients'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* AI Analysis Result Panel (Right) */}
          <div className="lg:col-span-5 space-y-6">
            {scanResult ? (
              <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 shadow-2xl border border-orange-200/80 dark:border-zinc-800 space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                {activeTab === 'mood' ? (
                  <>
                    <div className="flex items-start justify-between border-b border-zinc-100 dark:border-zinc-800 pb-4">
                      <div>
                        <span className="text-[10px] font-black uppercase text-orange-600 tracking-wider">Detected Emotional State</span>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-3xl">{scanResult.emoji}</span>
                          <h3 className="text-2xl font-black text-zinc-900 dark:text-white">
                            {scanResult.emotion}
                          </h3>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 dark:bg-green-950/60 dark:text-green-400 font-extrabold text-xs">
                        {scanResult.confidence}% Accuracy
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Facial Micro-Signals</h4>
                      <div className="space-y-1.5">
                        {scanResult.indicators.map((ind, i) => (
                          <div key={i} className="flex items-center space-x-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                            <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
                            <span>{ind}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Food Recommendation */}
                    <div className="p-4 rounded-2xl bg-orange-50/60 dark:bg-zinc-800/60 border border-orange-200/50 dark:border-zinc-700 space-y-3">
                      <span className="text-[10px] font-black uppercase text-orange-600 tracking-wider">AI Perfect Match Dish</span>
                      <div className="flex space-x-3">
                        <img
                          src={scanResult.recommendedFood.image}
                          alt={scanResult.recommendedFood.name}
                          className="w-20 h-20 rounded-xl object-cover shrink-0 shadow-md"
                        />
                        <div className="flex-1 space-y-1">
                          <h5 className="font-extrabold text-sm text-zinc-900 dark:text-white">
                            {scanResult.recommendedFood.name}
                          </h5>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                            {scanResult.recommendedFood.restaurant}
                          </p>
                          <div className="flex items-center space-x-3 pt-1">
                            <span className="text-sm font-black text-orange-600 dark:text-orange-400">
                              ₹{scanResult.recommendedFood.price}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-200 dark:bg-zinc-700 font-bold text-zinc-700 dark:text-zinc-300">
                              {scanResult.recommendedFood.calories}
                            </span>
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 italic bg-white dark:bg-zinc-900 p-2.5 rounded-xl border border-orange-100 dark:border-zinc-800">
                        "{scanResult.recommendedFood.moodReason}"
                      </p>
                      <button
                        onClick={() => addToCart(scanResult.recommendedFood)}
                        className="w-full py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs shadow-md shadow-orange-500/20 transition flex items-center justify-center space-x-2"
                      >
                        <Utensils className="w-4 h-4" />
                        <span>Add Mood Match Dish to Cart (₹{scanResult.recommendedFood.price})</span>
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-start justify-between border-b border-zinc-100 dark:border-zinc-800 pb-4">
                      <div>
                        <span className="text-[10px] font-black uppercase text-orange-600 tracking-wider">Identified Gourmet Dish</span>
                        <h3 className="text-2xl font-black text-zinc-900 dark:text-white mt-1">
                          {scanResult.dishName}
                        </h3>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 font-extrabold text-xs">
                        {scanResult.confidence}% Match
                      </span>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Extracted Ingredients</h4>
                      <div className="flex flex-wrap gap-2">
                        {scanResult.ingredients.map((ing, i) => (
                          <span key={i} className="px-3 py-1 rounded-lg bg-orange-100 dark:bg-zinc-800 text-orange-700 dark:text-orange-300 font-extrabold text-xs">
                            🌿 {ing}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Nutrition Breakdown */}
                    <div className="grid grid-cols-4 gap-2 text-center p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50">
                      <div>
                        <p className="text-[10px] text-zinc-500 font-bold uppercase">Calories</p>
                        <p className="text-sm font-black text-orange-600">{scanResult.nutrition.calories}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-zinc-500 font-bold uppercase">Protein</p>
                        <p className="text-sm font-black text-zinc-800 dark:text-zinc-200">{scanResult.nutrition.protein}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-zinc-500 font-bold uppercase">Carbs</p>
                        <p className="text-sm font-black text-zinc-800 dark:text-zinc-200">{scanResult.nutrition.carbs}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-zinc-500 font-bold uppercase">Fat</p>
                        <p className="text-sm font-black text-zinc-800 dark:text-zinc-200">{scanResult.nutrition.fat}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => addToCart(scanResult.matchedFood)}
                      className="w-full py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs shadow-md shadow-orange-500/20 transition flex items-center justify-center space-x-2"
                    >
                      <Utensils className="w-4 h-4" />
                      <span>Order Equivalent Dish from Partner Kitchen</span>
                    </button>
                  </>
                )}
              </div>
            ) : (
              <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 shadow-xl border border-zinc-200/80 dark:border-zinc-800 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-orange-100 dark:bg-zinc-800 text-orange-500 flex items-center justify-center mx-auto">
                  <Sparkles className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-zinc-900 dark:text-white">
                    {activeTab === 'mood' ? 'Ready to Detect Emotion' : 'Ready to Scan Dish'}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 max-w-xs mx-auto">
                    Click the scan button to launch the AI vision model and receive your personalized mood analysis.
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
