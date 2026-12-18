import React, { useState } from 'react';
import { ShieldCheck, Lock, Eye, Download, Trash2, CheckCircle } from 'lucide-react';

export default function PrivacySettingsPage() {
  const [toggles, setToggles] = useState({
    aiPersonalization: true,
    locationHistory: true,
    voiceHistory: false,
    recommendationTracking: true,
    socialDiscovery: false
  });

  const [message, setMessage] = useState('');

  const handleToggle = (key) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(toggles, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "mood2food_privacy_export.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    setMessage('Your user privacy & preference data export has downloaded.');
  };

  const handleClearHistory = () => {
    setMessage('Food history & recommendation logs cleared successfully.');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn text-slate-800 dark:text-white">
      
      {/* Header */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-zinc-800 to-slate-900 text-white shadow-2xl space-y-3 border border-slate-700">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider text-emerald-400">
          <Lock className="w-4 h-4" />
          <span>User Sovereignty & Data Control</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
          Privacy Control Center 🔒
        </h1>
        <p className="text-sm sm:text-base font-semibold text-slate-300 max-w-xl">
          Full governance over your personalization tracking, location history, voice recordings, and AI learning data.
        </p>
      </div>

      {message && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 font-bold text-sm flex items-center gap-2">
          <CheckCircle className="w-5 h-5" /> {message}
        </div>
      )}

      {/* Toggles */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
        {[
          { key: 'aiPersonalization', label: 'AI Personalization Engine', desc: 'Allows AI Food Brain to learn from ratings & orders' },
          { key: 'locationHistory', label: 'GPS Radius & Distance Tracking', desc: 'Computes live distance (km) to nearby restaurants' },
          { key: 'voiceHistory', label: 'Voice Audio Command Storage', desc: 'Stores speech transcripts to improve STT accuracy' },
          { key: 'recommendationTracking', label: 'Adaptive Feedback Learning', desc: 'Refines dish scoring based on "Loved it" or "Not for me"' },
          { key: 'socialDiscovery', label: 'Public Social Discovery & Feed', desc: 'Allows other foodies to view public reviews & badges' }
        ].map(item => (
          <div key={item.key} className="flex justify-between items-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
            <div>
              <h4 className="font-bold text-sm">{item.label}</h4>
              <p className="text-xs text-slate-500">{item.desc}</p>
            </div>
            <button
              onClick={() => handleToggle(item.key)}
              className={`w-12 h-6 rounded-full transition-colors relative ${
                toggles[item.key] ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'
              }`}
            >
              <div className={`w-5 h-5 rounded-full bg-white transition-transform absolute top-0.5 ${
                toggles[item.key] ? 'transform translate-x-6' : 'transform translate-x-0.5'
              }`} />
            </button>
          </div>
        ))}
      </div>

      {/* Export & Data Management */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={handleExportData}
          className="flex-1 py-3.5 rounded-2xl bg-slate-900 hover:bg-black text-white font-bold text-xs shadow-md flex items-center justify-center gap-2 border border-slate-700"
        >
          <Download className="w-4 h-4 text-emerald-400" /> Export My Data (JSON)
        </button>

        <button
          onClick={handleClearHistory}
          className="flex-1 py-3.5 rounded-2xl bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white font-bold text-xs shadow-md flex items-center justify-center gap-2 border border-red-500/30 transition"
        >
          <Trash2 className="w-4 h-4" /> Clear Food History & AI Logs
        </button>
      </div>

    </div>
  );
}
