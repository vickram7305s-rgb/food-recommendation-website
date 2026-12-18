const BASE_URL = import.meta.env.VITE_API_URL || '/api';

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('mood_to_food_token');
  
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...options.headers
  };

  const config = {
    ...options,
    headers
  };

  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, config);
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || 'API request failed');
    }

    return data;
  } catch (err) {
    console.error(`API Error [${endpoint}]:`, err);
    throw err;
  }
}

export const api = {
  // Auth
  register: (body) => request('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  login: (body) => request('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  getMe: () => request('/auth/me'),

  // Mood
  analyzeMood: (input) => request('/mood/analyze', { method: 'POST', body: JSON.stringify({ input }) }),
  getMoodHistory: () => request('/mood/history'),

  // Foods
  getFoods: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/foods${query ? `?${query}` : ''}`);
  },
  getFoodById: (id) => request(`/foods/${id}`),
  toggleSaveFood: (id) => request(`/foods/${id}/save`, { method: 'POST' }),
  getSavedFoods: () => request('/foods/saved/all'),

  // Recommendations
  getRecommendations: (moodAnalysisId, overridePreferences) => 
    request('/recommendations', {
      method: 'POST',
      body: JSON.stringify({ mood_analysis_id: moodAnalysisId, override_preferences: overridePreferences })
    }),
  getRecommendationHistory: () => request('/recommendations/history'),

  // Profile & Preferences
  getProfile: () => request('/profile'),
  updatePreferences: (preferences) => request('/profile/preferences', { method: 'PUT', body: JSON.stringify(preferences) }),

  // Feedback
  submitFeedback: (recommendationId, ratingScore, comments) =>
    request('/feedback', {
      method: 'POST',
      body: JSON.stringify({ recommendation_id: recommendationId, rating_score: ratingScore, comments })
    }),

  // Analytics & Admin
  getMoodJourneyAnalytics: () => request('/analytics/journey'),
  getAdminStats: () => request('/admin/stats'),
  addFood: (food) => request('/admin/foods', { method: 'POST', body: JSON.stringify(food) }),
  updateFood: (id, food) => request(`/admin/foods/${id}`, { method: 'PUT', body: JSON.stringify(food) }),
  deleteFood: (id) => request(`/admin/foods/${id}`, { method: 'DELETE' }),

  // Chatbot
  sendChatMessage: (message) => request('/chatbot/message', { method: 'POST', body: JSON.stringify({ message }) }),

  // Pantry
  matchPantryRecipes: (ingredients) => request('/pantry/match', { method: 'POST', body: JSON.stringify({ ingredients }) }),
  transformLeftovers: (leftovers) => request('/pantry/leftovers', { method: 'POST', body: JSON.stringify({ leftovers }) }),

  // Meal Planner
  generateMealPlan: () => request('/meal-planner/generate', { method: 'POST' }),
  getSavedMealPlan: () => request('/meal-planner/saved'),

  // Vision Image AI
  classifyFoodImage: (filename) => request('/vision/classify', { method: 'POST', body: JSON.stringify({ filename }) }),

  // Personality
  getUserPersonality: () => request('/personality'),

  // Collections
  getCollections: () => request('/collections'),
  createCollection: (body) => request('/collections', { method: 'POST', body: JSON.stringify(body) }),

  // Privacy
  exportUserData: () => request('/privacy/export'),
  wipeMoodHistory: () => request('/privacy/mood-history', { method: 'DELETE' }),
  resetRecommendationProfile: () => request('/privacy/reset-profile', { method: 'POST' })
};
