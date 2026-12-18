import React, { useState } from 'react';
import { ShieldAlert, ShieldCheck, Camera, Upload, AlertTriangle, Sparkles, CheckCircle2, RefreshCw } from 'lucide-react';

export default function AllergenScannerPage() {
  const [dragActive, setDragActive] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);

  const [allergies, setAllergies] = useState(['Peanuts', 'Gluten', 'Dairy']);

  const handleSimulateScan = () => {
    setScanning(true);
    setScanResult(null);

    setTimeout(() => {
      setScanResult({
        dishName: 'Thai Peanut Noodle Salad with Crispy Tofu',
        safetyStatus: 'Danger', // 'Safe' | 'Caution' | 'Danger'
        safetyScore: 35,
        detectedAllergens: [
          { name: 'Peanuts / Tree Nuts', level: 'High Danger 🔴', detail: 'Contains crushed peanuts & peanut oil sauce' },
          { name: 'Gluten / Wheat', level: 'Moderate Risk 🟡', detail: 'Wheat noodles used in dish' }
        ],
        safeSubstitutions: 'Request rice noodles instead of wheat noodles, and substitute peanut sauce with sesame-soy dressing.',
        ingredientsList: ['Wheat Noodles', 'Peanut Oil', 'Crushed Peanuts', 'Tofu', 'Coriander', 'Lime', 'Soy Sauce']
      });
      setScanning(false);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs font-bold uppercase tracking-wider">
          <ShieldAlert className="w-4 h-4" />
          <span>Computer Vision Medical Health AI</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-zinc-100">
          AI Allergen & Health Scanner
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
          Scan restaurant menu photos or food ingredient labels to detect hidden allergens matched against your personal medical profile.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Upload Scanner Box */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6">
            <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100 flex items-center space-x-2">
              <Camera className="w-5 h-5 text-rose-500" />
              <span>Menu Photo / Label Scanner</span>
            </h3>

            {/* Upload Area */}
            <div
              onClick={handleSimulateScan}
              className="border-2 border-dashed border-rose-500/40 rounded-3xl p-8 text-center space-y-3 bg-rose-500/5 hover:bg-rose-500/10 transition-all cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-rose-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-rose-500/30">
                <Upload className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs font-black uppercase text-zinc-900 dark:text-white">Upload Menu / Food Label Photo</p>
                <p className="text-[11px] text-zinc-500 mt-1">Tap or drop image file here to scan for allergens</p>
              </div>
            </div>

            {/* Allergy Profile */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Your Active Allergy Profile</label>
              <div className="flex flex-wrap gap-2">
                {allergies.map((alg, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-xl bg-rose-500/10 text-rose-700 dark:text-rose-300 text-xs font-bold border border-rose-500/20">
                    ⚠️ {alg}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={handleSimulateScan}
              disabled={scanning}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-red-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-rose-500/30 flex items-center justify-center space-x-2"
            >
              {scanning ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>AI Computer Vision Scanning...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-pink-200" />
                  <span>Scan Menu Photo Now</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Scan Result Display */}
        <div className="lg:col-span-7 space-y-6">
          {scanResult ? (
            <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6 border border-rose-500/30">
              
              <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4">
                <div>
                  <span className="px-3 py-1 rounded-full bg-rose-500 text-white text-[11px] font-black uppercase tracking-wider">
                    {scanResult.safetyStatus} Alert Detected
                  </span>
                  <h2 className="text-2xl font-black text-zinc-900 dark:text-white mt-2">
                    {scanResult.dishName}
                  </h2>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-black uppercase text-zinc-400">Safety Score</span>
                  <p className="text-3xl font-black font-mono text-rose-500">{scanResult.safetyScore}/100</p>
                </div>
              </div>

              {/* Detected Allergens */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Detected Allergen Triggers</h4>
                <div className="space-y-2">
                  {scanResult.detectedAllergens.map((alg, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-xs text-rose-900 dark:text-rose-200">{alg.name}</span>
                        <span className="text-[10px] font-bold text-rose-600">{alg.level}</span>
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-300">{alg.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Safe AI Substitution Suggestions */}
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-1">
                <h4 className="text-xs font-bold text-amber-700 dark:text-amber-300 uppercase tracking-wider">AI Chef Safe Substitution Advice</h4>
                <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium">
                  {scanResult.safeSubstitutions}
                </p>
              </div>

            </div>
          ) : (
            <div className="glass-panel p-12 text-center rounded-3xl space-y-3">
              <ShieldCheck className="w-12 h-12 text-zinc-400 mx-auto" />
              <p className="text-sm font-semibold text-zinc-500">Upload a menu or food label photo to display real-time AI allergen analysis.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
