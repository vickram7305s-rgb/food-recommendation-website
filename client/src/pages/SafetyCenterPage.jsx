import React, { useState } from 'react';
import { ShieldCheck, PhoneCall, AlertTriangle, MapPin, CheckCircle, Lock } from 'lucide-react';

export default function SafetyCenterPage() {
  const [safeDiningMode, setSafeDiningMode] = useState(true);
  const [sosTriggered, setSosTriggered] = useState(false);

  const handleTriggerSOS = () => {
    setSosTriggered(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn text-slate-800 dark:text-white">
      
      {/* Header */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-slate-900 text-white shadow-2xl space-y-3">
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4 text-emerald-200" />
          <span>Trust & Safe Dining Assurance</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
          Trust & Safety Center 🛡️
        </h1>
        <p className="text-sm sm:text-base font-semibold text-emerald-100 max-w-xl">
          Verified safe dining spaces, ladies-only seating, live location sharing with trusted contacts, and instant emergency response integration.
        </p>
      </div>

      {/* Emergency SOS Banner */}
      <div className="p-6 rounded-3xl bg-red-500/10 border-2 border-red-500/40 space-y-4 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-red-500 text-white rounded-2xl">
              <AlertTriangle className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="font-black text-lg text-red-600 dark:text-red-400">Emergency Assistance (SOS)</h3>
              <p className="text-xs text-slate-500">Instantly broadcasts your live GPS coordinates to emergency contacts & restaurant staff.</p>
            </div>
          </div>
          <button
            onClick={handleTriggerSOS}
            className="px-6 py-3 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-black text-sm shadow-lg animate-pulse"
          >
            🚨 SOS ASSIST
          </button>
        </div>

        {sosTriggered && (
          <div className="p-4 rounded-2xl bg-red-600 text-white font-bold text-xs flex items-center justify-between">
            <span>🚨 Live Emergency Broadcast Active! Coordinates: 11.6643° N, 78.1460° E (Salem Central). Contacting trusted contacts...</span>
            <button onClick={() => setSosTriggered(false)} className="underline text-red-200 font-extrabold">Cancel SOS</button>
          </div>
        )}
      </div>

      {/* Safe Dining Toggle */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-black text-lg text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-500" /> Safe Dining Mode
            </h3>
            <p className="text-xs text-slate-500">Filters verified safe restaurants with ladies-only seating & CCTV coverage</p>
          </div>
          <button
            onClick={() => setSafeDiningMode(!safeDiningMode)}
            className={`px-4 py-2 rounded-xl text-xs font-black transition ${
              safeDiningMode ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-700'
            }`}
          >
            {safeDiningMode ? '🛡️ Safe Mode ON' : 'Off'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-bold text-slate-600 dark:text-slate-300">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" /> Verified Seating Zones
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" /> Live Location Sharing
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" /> Direct Manager Helpline
          </div>
        </div>
      </div>

    </div>
  );
}
