import React, { useState } from 'react';
import { api } from '../services/api';
import { ShieldCheck, Download, Trash2, RefreshCcw, Lock, Check } from 'lucide-react';

export default function PrivacyCenterPage() {
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleExportData = async () => {
    setLoading(true);
    try {
      const res = await api.exportUserData();
      const jsonStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(res.data, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", jsonStr);
      downloadAnchor.setAttribute("download", `mood_to_food_user_data.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      setMsg('User data exported successfully!');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleWipeHistory = async () => {
    if (window.confirm('Are you sure you want to delete your mood history logs? This action cannot be undone.')) {
      setLoading(true);
      try {
        await api.wipeMoodHistory();
        setMsg('Mood history logs deleted.');
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleResetProfile = async () => {
    if (window.confirm('Reset recommendation profile weights and past feedback?')) {
      setLoading(true);
      try {
        await api.resetRecommendationProfile();
        setMsg('Recommendation personalization profile reset.');
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-bold uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4" />
          <span>User Privacy Control Center</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-zinc-100">
          Your Data & Privacy Control
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-lg mx-auto">
          We respect your data rights. Export your personal data, reset recommendation personalization profiles, or delete mood logs at any time.
        </p>
      </div>

      {msg && (
        <div className="p-4 rounded-2xl bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-bold text-xs text-center flex items-center justify-center space-x-2">
          <Check className="w-4 h-4" />
          <span>{msg}</span>
        </div>
      )}

      <div className="space-y-6">
        
        {/* Export Data Card */}
        <div className="glass-panel p-6 rounded-3xl flex items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100">Export All My Data</h3>
            <p className="text-xs text-zinc-500">Download a complete JSON copy of your preferences, saved foods, and mood history.</p>
          </div>
          <button
            onClick={handleExportData}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs flex items-center space-x-2 shadow-md flex-shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Export Data</span>
          </button>
        </div>

        {/* Reset Recommendation Profile */}
        <div className="glass-panel p-6 rounded-3xl flex items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100">Reset Recommendation Profile</h3>
            <p className="text-xs text-zinc-500">Clear past feedback ratings and recommendation weights to start discovery fresh.</p>
          </div>
          <button
            onClick={handleResetProfile}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-900 text-white font-bold text-xs flex items-center space-x-2 flex-shrink-0"
          >
            <RefreshCcw className="w-4 h-4" />
            <span>Reset Profile</span>
          </button>
        </div>

        {/* Wipe History */}
        <div className="glass-panel p-6 rounded-3xl flex items-center justify-between gap-4 border-l-4 border-l-red-500">
          <div className="space-y-1">
            <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100">Delete Mood History Logs</h3>
            <p className="text-xs text-zinc-500">Permanently delete all past recorded mood logs and natural language inputs.</p>
          </div>
          <button
            onClick={handleWipeHistory}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold text-xs flex items-center space-x-2 shadow-md flex-shrink-0"
          >
            <Trash2 className="w-4 h-4" />
            <span>Delete History</span>
          </button>
        </div>

      </div>

    </div>
  );
}
