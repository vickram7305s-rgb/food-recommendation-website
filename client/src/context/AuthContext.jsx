import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [preferences, setPreferences] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUserSession() {
      const token = localStorage.getItem('mood_to_food_token');
      if (token) {
        try {
          const res = await api.getMe();
          setUser(res.data.user);
          setPreferences(res.data.preferences);
        } catch (err) {
          console.warn('Session expired or invalid:', err);
          localStorage.removeItem('mood_to_food_token');
        }
      }
      setLoading(false);
    }
    loadUserSession();
  }, []);

  const login = async (email, password) => {
    const res = await api.login({ email, password });
    localStorage.setItem('mood_to_food_token', res.data.token);
    setUser(res.data.user);
    // Load preferences
    try {
      const meRes = await api.getMe();
      setPreferences(meRes.data.preferences);
    } catch (e) {
      // ignore
    }
    return res;
  };

  const register = async (name, email, password, role = 'user') => {
    const res = await api.register({ name, email, password, role });
    localStorage.setItem('mood_to_food_token', res.data.token);
    setUser(res.data.user);
    return res;
  };

  const logout = () => {
    localStorage.removeItem('mood_to_food_token');
    setUser(null);
    setPreferences(null);
  };

  const updatePreferencesState = (newPrefs) => {
    setPreferences(newPrefs);
  };

  return (
    <AuthContext.Provider value={{ user, preferences, loading, login, register, logout, updatePreferencesState }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
