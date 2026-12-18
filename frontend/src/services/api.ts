import axios from 'axios';
import {
  User,
  UserPreference,
  MoodAnalysis,
  Food,
  RecommendationResponse,
  FilterState
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('m2f_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  login: async (email: string, password: string) => {
    const response = await api.post<{ token: string; user: User }>('/auth/login', { email, password });
    return response.data;
  },
  register: async (name: string, email: string, password: string) => {
    const response = await api.post<{ token: string; user: User }>('/auth/register', { name, email, password });
    return response.data;
  },
  getProfile: async () => {
    const response = await api.get<User>('/auth/me');
    return response.data;
  },
  getPreferences: async () => {
    const response = await api.get<UserPreference>('/auth/preferences');
    return response.data;
  },
  updatePreferences: async (prefs: Partial<UserPreference>) => {
    const response = await api.put<UserPreference>('/auth/preferences', prefs);
    return response.data;
  }
};

export const moodApi = {
  analyzeMood: async (input: string) => {
    const response = await api.post<MoodAnalysis>('/mood/analyze', { input });
    return response.data;
  },
  getHistory: async () => {
    const response = await api.get<MoodAnalysis[]>('/mood/history');
    return response.data;
  }
};

export const foodApi = {
  getFoods: async (params?: Partial<FilterState> & { page?: number; limit?: number }) => {
    const response = await api.get<{
      foods: Food[];
      total_items: number;
      total_pages: number;
      current_page: number;
      limit: number;
    }>('/foods', { params });
    return response.data;
  },
  getFoodById: async (id: string) => {
    const response = await api.get<Food>(`/foods/${id}`);
    return response.data;
  },
  seedDatabase: async () => {
    const response = await api.post<{ message: string; seeded_count: number }>('/foods/seed');
    return response.data;
  }
};

export const recommendationApi = {
  getRecommendations: async (moodInput: string, limit = 6, userPrefs?: Partial<UserPreference>) => {
    const response = await api.post<RecommendationResponse>('/recommendations', {
      mood_input: moodInput,
      limit,
      user_preferences: userPrefs
    });
    return response.data;
  },
  getPantryRecommendations: async (ingredients: string[]) => {
    const response = await api.post<{
      matched_foods: Array<{ food: Food; match_score: number; matching_ingredients: string[]; missing_ingredients: string[] }>;
      summary: string;
    }>('/recommendations/pantry', { ingredients });
    return response.data;
  }
};
