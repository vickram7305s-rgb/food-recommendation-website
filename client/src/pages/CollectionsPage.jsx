import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { FolderPlus, Plus, Lock, Globe, Utensils } from 'lucide-react';

export default function CollectionsPage() {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    loadCollections();
  }, []);

  async function loadCollections() {
    setLoading(true);
    try {
      const res = await api.getCollections();
      setCollections(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      await api.createCollection({ title, description, is_private: true });
      setShowModal(false);
      setTitle('');
      setDescription('');
      loadCollections();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <div>
          <h1 className="text-3xl font-black text-zinc-900 dark:text-zinc-100">Custom Food Collections</h1>
          <p className="text-xs text-zinc-500 mt-1">Organize your saved favorites into custom culinary folders.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-5 py-2.5 rounded-xl bg-brand-500 text-white font-bold text-xs flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>New Collection</span>
        </button>
      </div>

      {loading ? (
        <LoadingSkeleton count={3} />
      ) : collections.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map((col) => (
            <div key={col.id} className="glass-panel p-6 rounded-3xl space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100">{col.title}</h3>
                {col.is_private ? <Lock className="w-4 h-4 text-zinc-400" /> : <Globe className="w-4 h-4 text-emerald-500" />}
              </div>
              <p className="text-xs text-zinc-500 line-clamp-2">{col.description || 'Custom food recipe collection.'}</p>
              <span className="text-[10px] font-bold text-brand-500 uppercase tracking-wider block">
                {col.food_ids?.length || 0} Foods Saved
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-panel p-12 text-center rounded-3xl space-y-3">
          <p className="text-zinc-500 text-sm">No custom collections created yet.</p>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <form onSubmit={handleCreate} className="glass-panel p-8 rounded-3xl max-w-md w-full space-y-4">
            <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100">Create Food Collection</h3>
            <input
              type="text"
              placeholder="Collection Title (e.g. Comfort Foods)"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-white dark:bg-zinc-800 border text-xs"
            />
            <textarea
              placeholder="Description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-white dark:bg-zinc-800 border text-xs"
            />
            <div className="flex justify-end space-x-2 pt-2">
              <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-xl text-xs font-bold bg-zinc-200 dark:bg-zinc-700">Cancel</button>
              <button type="submit" className="px-5 py-2 rounded-xl text-xs font-bold bg-brand-500 text-white">Create</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
