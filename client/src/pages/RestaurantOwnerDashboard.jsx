import React, { useState, useEffect } from 'react';
import { Store, Utensils, Table, ShoppingBag, Activity, CheckCircle2, Clock, RefreshCw, Plus, Trash2 } from 'lucide-react';

export default function RestaurantOwnerDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Table creation state
  const [newTableNumber, setNewTableNumber] = useState('');
  const [newTableCapacity, setNewTableCapacity] = useState(4);
  const [newTableZone, setNewTableZone] = useState('Window');
  const [newTableCharge, setNewTableCharge] = useState(100);
  const [isAddingTable, setIsAddingTable] = useState(false);

  const fetchDashboard = () => {
    setLoading(true);
    fetch('/api/owner/dashboard')
      .then(res => res.json())
      .then(resData => {
        if (resData.success) {
          setData(resData.data);
        }
      })
      .catch(err => console.error('Owner error:', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      const resData = await res.json();
      if (resData.success) {
        alert(`Order status updated to ${newStatus}`);
        fetchDashboard();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleTableStatus = async (tableId, currentStatus) => {
    const nextStatus = currentStatus === 'Available' ? 'Unavailable' : 'Available';
    try {
      const res = await fetch(`/api/owner/tables/${tableId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus })
      });
      const resData = await res.json();
      if (resData.success) {
        fetchDashboard();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateTableCharge = async (tableId, currentCharge) => {
    const newCharge = prompt('Enter new Table Booking Fee (₹):', currentCharge || 100);
    if (!newCharge || isNaN(newCharge)) return;
    try {
      const res = await fetch(`/api/owner/tables/${tableId}/charge`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tableCharge: parseFloat(newCharge) })
      });
      const resData = await res.json();
      if (resData.success) {
        fetchDashboard();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateBookingStatus = async (bookingId, newStatus) => {
    try {
      const res = await fetch(`/api/owner/bookings/${bookingId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      const resData = await res.json();
      if (resData.success) {
        alert(`Reservation status updated to ${newStatus}`);
        fetchDashboard();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddTableSubmit = async (e) => {
    e.preventDefault();
    if (!newTableNumber) return;
    try {
      const res = await fetch('/api/owner/tables', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          restaurantId: data?.restaurant?.id,
          tableNumber: newTableNumber,
          capacity: newTableCapacity,
          locationZone: newTableZone,
          tableCharge: newTableCharge
        })
      });
      const resData = await res.json();
      if (resData.success) {
        alert(resData.message);
        setNewTableNumber('');
        setNewTableCharge(100);
        setIsAddingTable(false);
        fetchDashboard();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteTable = async (tableId, tableNum) => {
    if (!window.confirm(`Are you sure you want to remove ${tableNum}?`)) return;
    try {
      const res = await fetch(`/api/owner/tables/${tableId}`, { method: 'DELETE' });
      const resData = await res.json();
      if (resData.success) {
        fetchDashboard();
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading && !data) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center animate-pulse">
        <div className="w-16 h-16 rounded-full border-4 border-orange-500 border-t-transparent animate-spin mx-auto mb-4" />
        <p className="text-zinc-600 dark:text-zinc-400 font-bold">Loading restaurant owner portal...</p>
      </div>
    );
  }

  const { restaurant, stats, active_orders, bookings, tables } = data || {};

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-orange-600 via-amber-500 to-rose-500 text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full bg-white/20">
            Restaurant Owner Portal
          </span>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight mt-2">{restaurant?.name || 'Owner Dashboard'}</h1>
          <p className="text-xs font-semibold opacity-90 mt-1">{restaurant?.address} • Manage table bookings, pre-ordered dishes & food orders</p>
        </div>

        <button onClick={fetchDashboard} className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center space-x-1.5">
          <RefreshCw className="w-4 h-4" />
          <span>Refresh Data</span>
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800">
          <span className="text-xs font-semibold text-zinc-500">Total Revenue</span>
          <h3 className="text-2xl font-black text-emerald-600">₹{stats?.total_revenue || 0}</h3>
        </div>
        <div className="glass-panel p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800">
          <span className="text-xs font-semibold text-zinc-500">Active Orders</span>
          <h3 className="text-2xl font-black text-orange-600">{stats?.active_orders_count || 0}</h3>
        </div>
        <div className="glass-panel p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800">
          <span className="text-xs font-semibold text-zinc-500">Table Reservations</span>
          <h3 className="text-2xl font-black text-amber-500">{stats?.bookings_count || 0}</h3>
        </div>
        <div className="glass-panel p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800">
          <span className="text-xs font-semibold text-zinc-500">Available Tables</span>
          <h3 className="text-2xl font-black text-blue-500">{stats?.available_tables_count || 0}</h3>
        </div>
      </div>

      {/* Incoming Table Reservations & Pre-ordered Dishes */}
      <div className="glass-panel p-8 rounded-3xl space-y-4 border border-zinc-200 dark:border-zinc-800 shadow-lg">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-black text-xl text-zinc-900 dark:text-white">Incoming Table Reservations & Pre-orders</h3>
            <p className="text-xs text-zinc-500">Guest table seating reservations with pre-booked meals & advance deposits</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-bold text-xs">
            {bookings?.length || 0} Total Bookings
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-bold">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-400 uppercase">
                <th className="pb-3">Code</th>
                <th className="pb-3">Guest Info</th>
                <th className="pb-3">Table & Time</th>
                <th className="pb-3">Deposit Paid</th>
                <th className="pb-3">Pre-Ordered Dishes</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right">Update Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200/60 dark:divide-zinc-800">
              {(bookings || []).map((b) => (
                <tr key={b.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40">
                  <td className="py-3 text-orange-600 font-mono">{b.booking_code}</td>
                  <td className="py-3 text-zinc-900 dark:text-white">
                    {b.user_name}
                    <div className="text-[10px] text-zinc-400">{b.user_phone} • {b.guests} guests</div>
                  </td>
                  <td className="py-3">
                    {b.table_number} ({b.location_zone})
                    <div className="text-[10px] font-mono text-amber-600 dark:text-amber-400">
                      {b.booking_date} @ {b.booking_time} {b.end_time ? `– ${b.end_time}` : ''}
                    </div>
                  </td>
                  <td className="py-3 text-emerald-600">₹{b.deposit_amount || 0} ({b.payment_method})</td>
                  <td className="py-3">
                    {Array.isArray(b.pre_ordered_dishes) && b.pre_ordered_dishes.length > 0 ? (
                      <div className="space-y-0.5">
                        {b.pre_ordered_dishes.map((d, i) => (
                          <span key={i} className="block text-[11px] text-amber-600 dark:text-amber-400 font-extrabold">
                            • {d.quantity}x {d.name}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-zinc-400 text-[10px]">No pre-orders</span>
                    )}
                  </td>
                  <td className="py-3">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-black ${
                      b.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-700' :
                      b.status === 'Seated' ? 'bg-blue-100 text-blue-700' :
                      b.status === 'Completed' ? 'bg-purple-100 text-purple-700' : 'bg-rose-100 text-rose-700'
                    }`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="py-3 text-right space-x-1">
                    {['Confirmed', 'Seated', 'Completed', 'Cancelled'].map((st) => (
                      <button
                        key={st}
                        onClick={() => handleUpdateBookingStatus(b.id, st)}
                        className="px-2 py-1 rounded-lg bg-zinc-200 dark:bg-zinc-700 text-[9px] hover:bg-orange-500 hover:text-white"
                      >
                        {st}
                      </button>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Incoming Food Delivery Orders */}
      <div className="glass-panel p-8 rounded-3xl space-y-4 border border-zinc-200 dark:border-zinc-800 shadow-lg">
        <h3 className="font-black text-xl text-zinc-900 dark:text-white">Incoming Delivery / Takeaway Orders</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-bold">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-400 uppercase">
                <th className="pb-3">Order Code</th>
                <th className="pb-3">Customer</th>
                <th className="pb-3">Type</th>
                <th className="pb-3">Amount</th>
                <th className="pb-3">Current Status</th>
                <th className="pb-3 text-right">Update Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200/60 dark:divide-zinc-800">
              {(active_orders || []).map((o) => (
                <tr key={o.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40">
                  <td className="py-3 text-orange-600 font-mono">{o.order_code}</td>
                  <td className="py-3 text-zinc-900 dark:text-white">{o.user_name} ({o.user_phone})</td>
                  <td className="py-3">{o.order_type}</td>
                  <td className="py-3 text-emerald-600">₹{o.total_amount}</td>
                  <td className="py-3">
                    <span className="px-2.5 py-1 rounded-full bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300 text-[10px] uppercase">
                      {o.status}
                    </span>
                  </td>
                  <td className="py-3 text-right space-x-1">
                    {['Preparing', 'Ready', 'Delivered'].map((st) => (
                      <button
                        key={st}
                        onClick={() => handleUpdateOrderStatus(o.id, st)}
                        className="px-2.5 py-1 rounded-lg bg-zinc-200 dark:bg-zinc-700 text-[10px] hover:bg-orange-500 hover:text-white"
                      >
                        {st}
                      </button>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Seating Table Floor Plan Layout Manager */}
      <div className="glass-panel p-8 rounded-3xl space-y-6 border border-zinc-200 dark:border-zinc-800 shadow-lg">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="font-black text-xl text-zinc-900 dark:text-white">Seating Table Floor Plan Layout</h3>
            <p className="text-xs text-zinc-500">Toggle live table status, set table booking fees (₹), or add new seating capacity</p>
          </div>
          <button
            onClick={() => setIsAddingTable(!isAddingTable)}
            className="px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow flex items-center space-x-1"
          >
            <Plus className="w-4 h-4" />
            <span>{isAddingTable ? 'Close Form' : 'Add New Table'}</span>
          </button>
        </div>

        {/* Add Table Form */}
        {isAddingTable && (
          <form onSubmit={handleAddTableSubmit} className="p-4 rounded-2xl bg-orange-50 dark:bg-zinc-800 border border-orange-200 dark:border-zinc-700 grid grid-cols-1 sm:grid-cols-5 gap-3 items-end">
            <div>
              <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">Table Number</label>
              <input
                type="text"
                required
                value={newTableNumber}
                onChange={(e) => setNewTableNumber(e.target.value)}
                placeholder="e.g. Table 09"
                className="w-full px-3 py-2 rounded-xl border text-xs font-bold bg-white dark:bg-zinc-900"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">Capacity (Guests)</label>
              <input
                type="number"
                min="1"
                max="20"
                value={newTableCapacity}
                onChange={(e) => setNewTableCapacity(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border text-xs font-bold bg-white dark:bg-zinc-900"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">Location Zone</label>
              <select
                value={newTableZone}
                onChange={(e) => setNewTableZone(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border text-xs font-bold bg-white dark:bg-zinc-900"
              >
                <option value="Window">Window Side</option>
                <option value="Corner">Cozy Corner</option>
                <option value="Main Floor">Main Floor</option>
                <option value="Private Booth">Private Booth</option>
                <option value="Outdoor Terrace">Outdoor Terrace</option>
                <option value="Bar Counter">Bar Counter</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">Table Charge (₹)</label>
              <input
                type="number"
                min="0"
                step="10"
                value={newTableCharge}
                onChange={(e) => setNewTableCharge(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border text-xs font-bold bg-white dark:bg-zinc-900"
              />
            </div>
            <button type="submit" className="py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shadow">
              Save Table
            </button>
          </form>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {(tables || []).map((tbl) => (
            <div
              key={tbl.id}
              className={`p-4 rounded-2xl border-2 text-center space-y-1.5 transition-all relative group ${
                tbl.status === 'Available'
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600'
                  : 'bg-zinc-500/10 border-zinc-500/30 text-zinc-500'
              }`}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteTable(tbl.id, tbl.table_number);
                }}
                className="absolute top-2 right-2 p-1 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white transition"
                title="Remove Table"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>

              <div onClick={() => handleToggleTableStatus(tbl.id, tbl.status)} className="cursor-pointer">
                <h4 className="text-sm font-black">{tbl.table_number}</h4>
                <p className="text-[10px] uppercase">{tbl.location_zone} ({tbl.capacity} Seats)</p>
                <span className="text-[11px] font-bold block pt-1">{tbl.status} (Toggle)</span>
              </div>

              <div className="pt-2 border-t border-current/10 flex items-center justify-between text-[11px]">
                <span className="font-extrabold text-amber-600 dark:text-amber-400">
                  Charge: ₹{tbl.table_charge !== undefined ? tbl.table_charge : 100}
                </span>
                <button
                  onClick={() => handleUpdateTableCharge(tbl.id, tbl.table_charge)}
                  className="px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-[10px] font-bold text-zinc-700 dark:text-zinc-300 hover:bg-amber-500 hover:text-white"
                >
                  Edit Fee
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
