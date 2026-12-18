import React, { useState, useEffect } from 'react';
import { Video, ShieldCheck, Flame, Clock, CheckCircle2, RefreshCw, ChefHat, Sparkles, MessageSquare, AlertCircle } from 'lucide-react';

export default function LiveKitchenCamPage() {
  const [prepProgress, setPrepProgress] = useState(65);
  const [currentStep, setCurrentStep] = useState('Garnish & Plating');

  const [chefNotes, setChefNotes] = useState([
    { time: '14:04 PM', note: 'Chef Marco just added freshly grated 24-month Parmesan & basil oil!' },
    { time: '14:01 PM', note: 'Truffle Mushroom Risotto reduced to creamy perfection over low flame.' },
    { time: '13:58 PM', note: 'Sauteing wild forest mushrooms in garlic herb butter.' },
    { time: '13:55 PM', note: 'Order accepted by Kitchen Station 3. Ingredients sanitized.' }
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setPrepProgress((prev) => (prev >= 100 ? 100 : prev + 5));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-bold uppercase tracking-wider">
          <Video className="w-4 h-4" />
          <span>Real-time Kitchen Transparency</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-zinc-100">
          AI Live Kitchen Cam & Monitor
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
          Watch your food being prepared live with real-time chef stream notes, hygiene ratings, and cooking progress tracking.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Live Kitchen Video Viewport */}
        <div className="lg:col-span-7 space-y-4">
          <div className="glass-card p-6 rounded-3xl space-y-4 border border-red-500/30 bg-zinc-950 text-white shadow-2xl relative overflow-hidden">
            
            {/* Live Badge Bar */}
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3 text-xs font-bold">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></span>
                <span className="text-red-500 uppercase tracking-widest font-black">● LIVE KITCHEN STREAM</span>
              </div>
              <div className="flex items-center space-x-3 text-zinc-400 text-[11px]">
                <span>Station #3</span>
                <span>•</span>
                <span>Camera 1080p HD</span>
              </div>
            </div>

            {/* Simulated Live Video Player Viewport */}
            <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden bg-zinc-900 flex items-center justify-center border border-zinc-800">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=80"
                alt="Live Kitchen"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

              {/* Watermark & Live Indicators */}
              <div className="absolute top-4 left-4 p-2.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-bold text-white flex items-center space-x-2">
                <ChefHat className="w-4 h-4 text-amber-400" />
                <span>Executive Chef Marco & Team</span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 flex items-center justify-between text-xs font-bold text-white">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <ShieldCheck className="w-4 h-4" /> Hygiene Verified 99.4%
                </span>
                <span className="text-amber-400 font-mono">Flame Temp: 185°C</span>
              </div>
            </div>

          </div>
        </div>

        {/* Right Column: Cooking Progress & Chef Stream Log */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Prep Progress Box */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100 flex items-center space-x-2">
                <Flame className="w-5 h-5 text-orange-500" />
                <span>Cooking Progress</span>
              </h3>
              <span className="font-mono font-black text-lg text-orange-500">{prepProgress}%</span>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="h-3 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-orange-500 via-amber-500 to-emerald-500 transition-all duration-500"
                  style={{ width: `${prepProgress}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] font-bold text-zinc-500">
                <span>Order Received</span>
                <span>Cooking</span>
                <span>{prepProgress >= 100 ? 'Ready!' : 'Plating'}</span>
              </div>
            </div>

            {/* Status Steps */}
            <div className="space-y-2.5 pt-2">
              {[
                { step: 'Sanitized Ingredients Prepped', done: true },
                { step: 'Sauteed over High Flame', done: true },
                { step: 'Garnish & Final Plating', done: prepProgress >= 65 },
                { step: 'Quality Inspection & Sealed', done: prepProgress >= 90 }
              ].map((st, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  <CheckCircle2 className={`w-4 h-4 ${st.done ? 'text-emerald-500' : 'text-zinc-300 dark:text-zinc-700'}`} />
                  <span className={st.done ? 'text-zinc-900 dark:text-white font-extrabold' : ''}>{st.step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Real-time Chef Stream Notes */}
          <div className="glass-panel p-6 rounded-3xl space-y-4">
            <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 flex items-center space-x-2">
              <MessageSquare className="w-4 h-4 text-orange-500" />
              <span>Real-time Chef Stream Notes</span>
            </h4>

            <div className="space-y-3">
              {chefNotes.map((cn, idx) => (
                <div key={idx} className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-700/60 space-y-0.5 text-xs">
                  <span className="text-[10px] font-mono text-orange-500 font-bold block">{cn.time}</span>
                  <p className="text-zinc-700 dark:text-zinc-300 font-medium">{cn.note}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
