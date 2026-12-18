import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { ShieldCheck, Plus, Trash2, Edit, Users, Utensils, Activity, Sparkles } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  // New Food Form State
  const [newFood, setNewFood] = useState({
    name: '',
    description: '',
    category: 'Comfort Food',
    cuisine: 'Italian',
    meal_type: 'Dinner',
    preparation_time: 25,
    calories: 450,
    protein: 18,
    carbohydrates: 50,
    fats: 15,
    vegetarian: true,
    vegan: false,
    spice_level: 'medium',
    price_range: '$$'
  });

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    try {
      const statsRes = await api.getAdminStats();
      const foodsRes = await api.getFoods({ limit: 50 });
      setStats(statsRes.data);
      setFoods(foodsRes.data.foods || []);
    } catch (err) {
      console.error('Admin load error:', err);
    } finally {
      setLoading(false);
    }
  }

  const handleCreateFood = async (e) => {
    e.preventDefault();
    try {
      await api.addFood(newFood);
      setShowAddModal(false);
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteFood = async (id) => {
    if (window.confirm('Are you sure you want to delete this food item?')) {
      try {
        await api.deleteFood(id);
        loadData();
      } catch (err) {
        console.error(err);
      }
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <LoadingSkeleton count={3} />
      </div>
    );
  }

  const totals = stats?.totals || {};

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-bold uppercase tracking-wider mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Admin Management</span>
          </div>
          <h1 className="text-3xl font-black text-zinc-900 dark:text-zinc-100">
            Platform Analytics & Food Management
          </h1>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs flex items-center space-x-2 shadow-lg shadow-brand-500/25 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Food Item</span>
        </button>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Restaurants', value: totals.restaurants || 6, icon: Utensils, color: 'text-orange-500' },
          { label: 'Today\'s Bookings', value: totals.todays_bookings || 0, icon: Activity, color: 'text-emerald-500' },
          { label: 'Available Tables', value: totals.available_tables || 48, icon: Sparkles, color: 'text-amber-500' },
          { label: 'Total Users', value: totals.users || 0, icon: Users, color: 'text-blue-500' }
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="glass-panel p-5 rounded-2xl flex items-center justify-between border border-zinc-200 dark:border-zinc-800 shadow-md">
              <div>
                <span className="text-xs font-semibold text-zinc-500">{card.label}</span>
                <h3 className="text-2xl font-black text-zinc-900 dark:text-zinc-100">{card.value}</h3>
              </div>
              <div className={`p-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 ${card.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Reservations Table */}
      {stats?.recent_bookings?.length > 0 && (
        <div className="glass-panel p-8 rounded-3xl space-y-4 border border-zinc-200 dark:border-zinc-800 shadow-lg">
          <h3 className="font-extrabold text-xl text-zinc-900 dark:text-white">Recent Table Reservations</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-bold">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-400 uppercase">
                  <th className="pb-3">Booking ID</th>
                  <th className="pb-3">Guest Name</th>
                  <th className="pb-3">Restaurant</th>
                  <th className="pb-3">Table</th>
                  <th className="pb-3">Date & Time</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200/60 dark:divide-zinc-800">
                {stats.recent_bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40">
                    <td className="py-3 text-orange-600 font-mono">{b.booking_code}</td>
                    <td className="py-3 text-zinc-900 dark:text-white">{b.user_name}</td>
                    <td className="py-3 text-zinc-700 dark:text-zinc-300">{b.restaurant_name}</td>
                    <td className="py-3 text-zinc-700 dark:text-zinc-300">{b.table_number}</td>
                    <td className="py-3 text-zinc-700 dark:text-zinc-300">{b.booking_date} {b.booking_time}</td>
                    <td className="py-3">
                      <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] uppercase">
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Food Items Table */}
      <div className="glass-panel p-8 rounded-3xl space-y-6">
        <h3 className="font-bold text-xl text-zinc-900 dark:text-zinc-100">Food Inventory Management</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-400 uppercase font-bold">
                <th className="pb-3">Food Item</th>
                <th className="pb-3">Cuisine</th>
                <th className="pb-3">Category</th>
                <th className="pb-3">Prep Time</th>
                <th className="pb-3">Calories</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200/60 dark:divide-zinc-800">
              {foods.map((item) => (
                <tr key={item.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40">
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100 flex items-center space-x-3">
                    <img src={item.image_url} alt={item.name} className="w-9 h-9 rounded-lg object-cover" />
                    <span>{item.name}</span>
                  </td>
                  <td className="py-3 text-zinc-600 dark:text-zinc-400">{item.cuisine}</td>
                  <td className="py-3 text-zinc-600 dark:text-zinc-400">{item.category}</td>
                  <td className="py-3 text-zinc-600 dark:text-zinc-400">{item.preparation_time}m</td>
                  <td className="py-3 text-zinc-600 dark:text-zinc-400">{item.calories} kcal</td>
                  <td className="py-3 text-right space-x-2">
                    <button
                      onClick={() => handleDeleteFood(item.id)}
                      className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Food Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <form onSubmit={handleCreateFood} className="glass-panel p-8 rounded-3xl max-w-lg w-full space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100">Add New Food Item</h3>

            <input
              type="text"
              placeholder="Food Name"
              required
              value={newFood.name}
              onChange={(e) => setNewFood({ ...newFood, name: e.target.value })}
              className="w-full p-2.5 rounded-xl bg-white dark:bg-zinc-800 border text-xs"
            />
            <textarea
              placeholder="Description"
              required
              value={newFood.description}
              onChange={(e) => setNewFood({ ...newFood, description: e.target.value })}
              className="w-full p-2.5 rounded-xl bg-white dark:bg-zinc-800 border text-xs"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Cuisine (e.g. Italian)"
                value={newFood.cuisine}
                onChange={(e) => setNewFood({ ...newFood, cuisine: e.target.value })}
                className="p-2.5 rounded-xl bg-white dark:bg-zinc-800 border text-xs"
              />
              <input
                type="text"
                placeholder="Category (e.g. Comfort Food)"
                value={newFood.category}
                onChange={(e) => setNewFood({ ...newFood, category: e.target.value })}
                className="p-2.5 rounded-xl bg-white dark:bg-zinc-800 border text-xs"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                placeholder="Prep Time (mins)"
                value={newFood.preparation_time}
                onChange={(e) => setNewFood({ ...newFood, preparation_time: Number(e.target.value) })}
                className="p-2.5 rounded-xl bg-white dark:bg-zinc-800 border text-xs"
              />
              <input
                type="number"
                placeholder="Calories"
                value={newFood.calories}
                onChange={(e) => setNewFood({ ...newFood, calories: Number(e.target.value) })}
                className="p-2.5 rounded-xl bg-white dark:bg-zinc-800 border text-xs"
              />
            </div>

            <div className="flex justify-end space-x-2 pt-4">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-zinc-200 dark:bg-zinc-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl text-xs font-bold bg-brand-500 text-white"
              >
                Create Item
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
