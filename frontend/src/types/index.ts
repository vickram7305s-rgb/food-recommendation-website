export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  avatar_url?: string;
  streak_days: number;
  created_at: string;
}

export interface UserPreference {
  id?: string;
  user_id?: string;
  dietary_type: string;
  cuisines: string[];
  avoid_ingredients: string[];
  allergies: string[];
  spice_preference: string;
  max_prep_time: number;
  max_calories: number;
}

export interface MoodAnalysis {
  id: string;
  raw_input: string;
  primary_mood: string;
  secondary_mood?: string;
  mood_intensity: number;
  confidence: number;
  context: string[];
  explanation: string;
  is_safety_trigger: boolean;
  created_at: string;
}

export interface Food {
  id: string;
  name: string;
  description: string;
  image_url: string;
  category: string;
  cuisine: string;
  meal_type: string;
  mood_tags: string[];
  ingredients: string[];
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  vegetarian: boolean;
  vegan: boolean;
  spice_level: string;
  allergens: string[];
  preparation_time: number;
  difficulty: string;
  price_range: string;
  rating: number;
  popularity_score: number;
  recipe_steps: string[];
  nutritional_notes?: string;
  created_at?: string;
}

export interface RecommendationBreakdown {
  mood_match: number;
  nutritional_fit: number;
  time_convenience: number;
  spice_alignment: number;
  dietary_safety: number;
  summary: string;
}

export interface RecommendationItem {
  food: Food;
  score: number;
  confidence: number;
  match_reasons: string[];
  warnings: string[];
  breakdown: RecommendationBreakdown;
}

export interface RecommendationResponse {
  recommendations: RecommendationItem[];
  mood_analysis: MoodAnalysis;
  disclaimer: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'momo' | 'system';
  text: string;
  timestamp: string;
  suggested_actions?: string[];
  food_recommendations?: Food[];
}

export interface PantryIngredient {
  id: string;
  name: string;
  category: string;
  quantity: string;
  days_remaining: number;
}

export interface MealPlanItem {
  id: string;
  meal_type: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
  food: Food;
  mood_target: string;
}

export interface MealPlanDay {
  day: string; // e.g. "Monday"
  date: string;
  meals: MealPlanItem[];
  target_calories: number;
}

export interface FilterState {
  search: string;
  category: string;
  cuisine: string;
  meal_type: string;
  dietary: string;
  spice_level: string;
  max_prep_time: number;
  max_calories: number;
  sort_by: string;
}
