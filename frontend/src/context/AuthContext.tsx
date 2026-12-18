import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserPreference } from '../types';
import { authApi } from '../services/api';

interface AuthContextType {
  user: User | null;
  preferences: UserPreference | null;
  token: string | null;
  isLoading: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  updatePreferences: (prefs: Partial<UserPreference>) => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [preferences, setPreferences] = useState<UserPreference | null>({
    dietary_type: 'no_preference',
    cuisines: ['Italian', 'Japanese', 'Indian', 'Mexican'],
    avoid_ingredients: [],
    allergies: [],
    spice_preference: 'medium',
    max_prep_time: 45,
    max_calories: 800
  });
  const [token, setToken] = useState<string | null>(localStorage.getItem('m2f_token'));
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem('m2f_token');
      if (storedToken) {
        try {
          const profile = await authApi.getProfile();
          setUser(profile);
          const prefs = await authApi.getPreferences();
          setPreferences(prefs);
        } catch (err) {
          console.error('Failed to restore session:', err);
          localStorage.removeItem('m2f_token');
          setToken(null);
        }
      }
      setIsLoading(false);
    };

    initAuth();
  }, []);

  const login = (newToken: string, newUser: User) => {
    localStorage.setItem('m2f_token', newToken);
    setToken(newToken);
    setUser(newUser);
    authApi.getPreferences().then(setPreferences).catch(() => {});
  };

  const logout = () => {
    localStorage.removeItem('m2f_token');
    setToken(null);
    setUser(null);
  };

  const updatePreferences = async (newPrefs: Partial<UserPreference>) => {
    if (token) {
      try {
        const updated = await authApi.updatePreferences(newPrefs);
        setPreferences(updated);
      } catch (err) {
        console.error('Failed to save backend preferences:', err);
        setPreferences(prev => prev ? { ...prev, ...newPrefs } : newPrefs as UserPreference);
      }
    } else {
      setPreferences(prev => prev ? { ...prev, ...newPrefs } : newPrefs as UserPreference);
    }
  };

  const refreshProfile = async () => {
    if (token) {
      try {
        const profile = await authApi.getProfile();
        setUser(profile);
      } catch (err) {
        console.error('Failed to refresh profile:', err);
      }
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        preferences,
        token,
        isLoading,
        login,
        logout,
        updatePreferences,
        refreshProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
