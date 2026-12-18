import React, { useState, useEffect } from 'react';
import { Activity, Server, Cpu, CheckCircle } from 'lucide-react';

export default function AdminAIDashboard() {
  const [data, setData] = useState(null);
  const [flags, setFlags] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/admin/ai').then(r => r.json()),
      fetch('/api/feature-flags').then(r => r.json())
    ]).then(([aiRes, flagRes]) => {
      if (aiRes.success) setData(aiRes.data);
      if (flagRes.success) setFlags(flagRes.data.flags || []);
    }).finally(() => setLoading(false));
  }, []);

  const toggleFlag = async (key, currentValue) => {
    const newValue = currentValue === 'true' ? 'false' : 'true';
    try {
      await fetch('/api/feature-flags', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, value: newValue })
      });
      setFlags(prev => prev.map(f => f.key === key ? { ...f, value: newValue } : f));
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white p-8 rounded-3xl shadow-xl mb-8 border border-slate-800">
        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          Admin Intelligence Dashboard 4.0
        </span>
        <h1 className="text-3xl font-black">AI Observability & Feature Flags</h1>
        <p className="text-slate-300 text-sm mt-1">Real-time metrics for AI request volume, model latency, token usage, and feature flag controls.</p>
      </div>

      {loading ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-slate-500 font-medium">Loading observability telemetry...</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Metrics */}
          {data && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
                <span className="text-xs font-bold uppercase text-slate-400">Total AI Requests</span>
                <div className="text-3xl font-black text-slate-900 dark:text-white mt-1">{data.totalRequests}</div>
              </div>
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
                <span className="text-xs font-bold uppercase text-slate-400">Average Latency</span>
                <div className="text-3xl font-black text-slate-900 dark:text-white mt-1">{data.averageLatencyMs} ms</div>
              </div>
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
                <span className="text-xs font-bold uppercase text-slate-400">Success Rate</span>
                <div className="text-3xl font-black text-emerald-600 mt-1">{data.successRate}</div>
              </div>
            </div>
          )}

          {/* Feature Flags Section */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">System Feature Flags</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {flags.map((flag) => {
                const isEnabled = flag.value === 'true';
                return (
                  <div key={flag.key} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">{flag.key}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{flag.description}</p>
                    </div>
                    <button
                      onClick={() => toggleFlag(flag.key, flag.value)}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                        isEnabled ? 'bg-emerald-600 text-white' : 'bg-slate-300 text-slate-700'
                      }`}
                    >
                      {isEnabled ? 'ENABLED' : 'DISABLED'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
