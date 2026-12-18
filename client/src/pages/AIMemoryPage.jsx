import React, { useState, useEffect } from 'react';
import { Brain, Sparkles, Trash2, CheckCircle, Shield, Plus, RefreshCw } from 'lucide-react';

export default function AIMemoryPage() {
  const [explicitMemories, setExplicitMemories] = useState([]);
  const [learnedMemories, setLearnedMemories] = useState([]);
  const [temporaryMemories, setTemporaryMemories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newContent, setNewContent] = useState('');
  const [message, setMessage] = useState('');

  const fetchMemories = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/food-brain/memories');
      const json = await res.json();
      if (json.success) {
        setExplicitMemories(json.data.explicit || []);
        setLearnedMemories(json.data.learned || []);
        setTemporaryMemories(json.data.temporary || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMemories();
  }, []);

  const handleAddMemory = async (e) => {
    e.preventDefault();
    if (!newContent.trim()) return;

    try {
      const res = await fetch('/api/food-brain/memories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ memoryType: 'explicit', content: newContent })
      });
      const json = await res.json();
      if (json.success) {
        setMessage('Explicit memory saved successfully.');
        setNewContent('');
        fetchMemories();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/food-brain/memories/${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        setExplicitMemories(prev => prev.filter(m => m.id !== id));
        setLearnedMemories(prev => prev.filter(m => m.id !== id));
        setTemporaryMemories(prev => prev.filter(m => m.id !== id));
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-purple-700 via-indigo-600 to-slate-900 text-white shadow-2xl space-y-3">
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
          <Brain className="w-4 h-4 text-purple-300" />
          <span>Food Memory 2.0 Tiers</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
          AI Memory Center 🧠
        </h1>
        <p className="text-sm sm:text-base font-semibold text-purple-100 max-w-2xl">
          Categorized into Explicit (what you told the AI), Learned (inferred from choices), and Temporary Context (short-term info).
        </p>
      </div>

      {/* Add Explicit Memory Form */}
      <form onSubmit={handleAddMemory} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={newContent}
          onChange={(e) => setNewContent(e.target.value)}
          placeholder="Tell the AI explicitly... (e.g., 'I strictly avoid raw peanuts and mushrooms')"
          className="flex-1 px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold outline-none"
        />
        <button type="submit" className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow transition-colors">
          <Plus className="w-4 h-4" /> Save Explicit Memory
        </button>
      </form>

      {message && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-xs flex items-center gap-2">
          <CheckCircle className="w-4 h-4" /> {message}
        </div>
      )}

      {loading ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <RefreshCw className="animate-spin text-3xl text-purple-600 mx-auto mb-2" />
          <p className="text-slate-500 text-sm">Retrieving memory tiers...</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Explicit Memory Tier */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              📌 Explicit Memory <span className="text-xs font-normal text-slate-400">(Directly stated preferences)</span>
            </h3>
            <div className="space-y-3">
              {explicitMemories.map(m => (
                <div key={m.id} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 flex justify-between items-center text-xs font-semibold">
                  <span className="text-slate-800 dark:text-slate-200">{m.content}</span>
                  <button onClick={() => handleDelete(m.id)} className="p-1.5 text-slate-400 hover:text-red-500">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Learned Memory Tier */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              🧠 Learned Preferences <span className="text-xs font-normal text-slate-400">(Inferred from past actions & ratings)</span>
            </h3>
            <div className="space-y-3">
              {learnedMemories.map(m => (
                <div key={m.id} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 flex justify-between items-center text-xs font-semibold">
                  <span className="text-slate-800 dark:text-slate-200">{m.content}</span>
                  <span className="px-2.5 py-1 bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 font-bold text-[10px] rounded-full">
                    Confidence: {Math.round((m.confidence || 0.9) * 100)}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Temporary Context Tier */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              ⏳ Temporary Context <span className="text-xs font-normal text-slate-400">(Short-term session information)</span>
            </h3>
            <div className="space-y-3">
              {temporaryMemories.map(m => (
                <div key={m.id} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 flex justify-between items-center text-xs font-semibold">
                  <span className="text-slate-800 dark:text-slate-200">{m.content}</span>
                  <button onClick={() => handleDelete(m.id)} className="p-1.5 text-slate-400 hover:text-red-500">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
