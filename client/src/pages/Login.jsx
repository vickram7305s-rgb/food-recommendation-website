import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UtensilsCrossed, LogIn, Lock, Mail } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Login failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (demoEmail, redirectPath) => {
    setError('');
    setLoading(true);
    try {
      await login(demoEmail, 'password123');
      navigate(redirectPath);
    } catch (err) {
      setError(err.message || 'Demo login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto my-12 px-4 space-y-6">
      <div className="glass-panel p-8 sm:p-10 rounded-3xl space-y-6 shadow-2xl">
        
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-500 to-brand-400 text-white mx-auto flex items-center justify-center shadow-lg shadow-brand-500/30">
            <UtensilsCrossed className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black text-zinc-900 dark:text-zinc-100">Welcome Back</h2>
          <p className="text-xs text-zinc-500">Log in to track table bookings, order food & access features.</p>
        </div>

        {/* Quick Demo Persona Switcher Bar */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-orange-500/10 to-amber-500/10 border border-orange-500/20 space-y-2">
          <div className="text-[11px] font-black uppercase tracking-wider text-orange-600 dark:text-orange-400">
            ⚡ Quick 1-Click Demo Login
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleDemoLogin('customer@demo.com', '/')}
              className="p-2 rounded-xl bg-white dark:bg-zinc-800 text-left hover:border-orange-500 border border-zinc-200 dark:border-zinc-700 transition"
            >
              <div className="text-xs font-bold text-zinc-900 dark:text-white">👤 Customer</div>
              <div className="text-[10px] text-zinc-500">Book table & dishes</div>
            </button>
            <button
              type="button"
              onClick={() => handleDemoLogin('owner@demo.com', '/owner-dashboard')}
              className="p-2 rounded-xl bg-white dark:bg-zinc-800 text-left hover:border-orange-500 border border-zinc-200 dark:border-zinc-700 transition"
            >
              <div className="text-xs font-bold text-zinc-900 dark:text-white">🏪 Owner</div>
              <div className="text-[10px] text-zinc-500">Manage reservations</div>
            </button>
            <button
              type="button"
              onClick={() => handleDemoLogin('driver@demo.com', '/delivery-dashboard')}
              className="p-2 rounded-xl bg-white dark:bg-zinc-800 text-left hover:border-orange-500 border border-zinc-200 dark:border-zinc-700 transition"
            >
              <div className="text-xs font-bold text-zinc-900 dark:text-white">🚴 Delivery Driver</div>
              <div className="text-[10px] text-zinc-500">Deliver food</div>
            </button>
            <button
              type="button"
              onClick={() => handleDemoLogin('admin@demo.com', '/admin')}
              className="p-2 rounded-xl bg-white dark:bg-zinc-800 text-left hover:border-orange-500 border border-zinc-200 dark:border-zinc-700 transition"
            >
              <div className="text-xs font-bold text-zinc-900 dark:text-white">🛡️ Admin</div>
              <div className="text-[10px] text-zinc-500">Platform metrics</div>
            </button>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-100 text-red-700 text-xs font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-3 text-zinc-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white dark:bg-zinc-800 text-xs border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-3 text-zinc-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white dark:bg-zinc-800 text-xs border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs shadow-lg shadow-brand-500/30 flex items-center justify-center space-x-2 transition-all"
          >
            <LogIn className="w-4 h-4" />
            <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
          </button>
        </form>

        <p className="text-center text-xs text-zinc-500">
          Don't have an account?{' '}
          <Link to="/register" className="font-bold text-brand-500 hover:underline">
            Register now
          </Link>
        </p>

      </div>
    </div>
  );
}
