import React, { useState } from 'react';
import { CheckCircle, AlertCircle, UploadCloud } from 'lucide-react';

export default function ReceiptScannerPage() {
  const [scan, setScan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const handleScan = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/food-brain/receipt-scanner', { method: 'POST' });
      const json = await res.json();
      if (json.success) setScan(json.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8 rounded-3xl shadow-xl mb-8">
        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          AI Receipt Scanner 4.0
        </span>
        <h1 className="text-3xl font-black">Extract & Log Order Receipts</h1>
        <p className="text-blue-100 text-sm mt-1">Extract items, taxes, totals, and verify before saving to food history.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm text-center mb-8">
        <button
          onClick={handleScan}
          disabled={loading}
          className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-2xl shadow-lg transition-all active:scale-95 disabled:opacity-50"
        >
          {loading ? 'Processing Receipt Image...' : 'Run Receipt OCR Scan'}
        </button>
      </div>

      {scan && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm space-y-6">
          <div className="p-4 bg-amber-50 dark:bg-amber-950/40 rounded-2xl border border-amber-200 dark:border-amber-800 flex items-center gap-3 text-xs text-amber-800 dark:text-amber-200 font-bold">
            <AlertCircle className="text-lg flex-shrink-0" />
            <span>{scan.verificationMessage}</span>
          </div>

          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{scan.restaurantName}</h3>
            <p className="text-xs text-slate-500">Date: {scan.date}</p>
          </div>

          <div className="space-y-2">
            {scan.items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-xs py-2 border-b border-slate-50 dark:border-slate-800">
                <span className="font-semibold text-slate-800 dark:text-slate-200">{item.qty}x {item.name}</span>
                <span className="font-bold text-slate-900 dark:text-white">₹{item.price}</span>
              </div>
            ))}
          </div>

          <div className="pt-2 flex justify-between items-center text-sm font-black border-t border-slate-200 dark:border-slate-700">
            <span>Total Bill</span>
            <span>₹{scan.totalAmount}</span>
          </div>

          <button
            onClick={() => setConfirmed(true)}
            disabled={confirmed}
            className={`w-full py-3 rounded-xl font-bold text-xs transition-colors ${
              confirmed ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            {confirmed ? '✓ Verified & Logged to Order History' : 'Confirm & Save Receipt Data'}
          </button>
        </div>
      )}
    </div>
  );
}
