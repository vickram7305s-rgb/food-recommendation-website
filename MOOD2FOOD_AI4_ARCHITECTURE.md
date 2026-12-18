# Mood2Food AI 4.0 — Architecture & System Design

## 1. Overview
Mood2Food AI 4.0 transforms the platform from a traditional food recommendation website into an **Intelligent Personal Food, Dining & Lifestyle OS**. The application evaluates real-world user context (time, day of week, weather, budget, companions, location, health goals, and historical cravings) to deliver explainable recommendations, automated meal planning, interactive decision flows, and in-restaurant dining assistance.

---

## 2. Food Brain 4.0 Architecture
Food Brain 4.0 is structured into 18 independent, modular intelligence engines:

```
User Context
    ↓
Context Engine
    ↓
Food Brain 4.0
├── 1. Mood Engine
├── 2. Taste Engine
├── 3. Craving Engine (v2)
├── 4. Budget Engine
├── 5. Weather Engine
├── 6. Time Engine
├── 7. Learning Engine
├── 8. Nutrition Engine
├── 9. Health Preference Engine
├── 10. Social Dining Engine
├── 11. Restaurant Intelligence Engine
├── 12. Occasion Engine
├── 13. Context Engine
├── 14. Personalization Engine
├── 15. Recommendation Ranking Engine
├── 16. Food Discovery Engine
├── 17. Decision Engine ("What Should I Eat?")
└── 18. Explainability Engine
    ↓
Recommendation Ranking (Configurable Weighted Signals)
    ↓
Explainable Recommendations with "WHY" Callouts
```

---

## 3. Database Schema (SQLite Native WAL with Node.js `DatabaseSync`)
33+ tables powering Mood2Food AI 4.0:
- `users`, `user_preferences`, `food_items`, `mood_analyses`, `recommendations`, `feedback`, `saved_foods`
- `food_memories_v2` (Explicit, Learned, Temporary tier separation)
- `craving_predictions` (Smart Craving 2.0 with feedback loop)
- `daily_food_plans`, `weekly_food_plans` (Intelligent meal schedules)
- `food_trips` (Destination culinary itineraries)
- `ai_logs` (AI Observability & latency/token telemetry)
- `feature_flags` (Granular system toggles)
- `receipt_scans`, `menu_scans`
- `restaurants`, `restaurant_tables`, `bookings`, `orders`, `payments`, `dining_groups`

---

## 4. API Endpoints
All AI 4.0 endpoints are clean REST APIs under `/api/food-brain/...`:
- `POST /api/food-brain/evaluate`
- `GET/POST /api/food-brain/daily-plan`
- `GET/POST /api/food-brain/weekly-plan`
- `GET /api/food-brain/craving-center` & `POST /api/food-brain/craving-feedback`
- `GET /api/food-brain/decision-flow` & `POST /api/food-brain/decision-evaluate`
- `POST /api/food-brain/companion`
- `GET /api/food-brain/restaurant-intel/:id` & `POST /api/food-brain/compare-restaurants`
- `POST /api/food-brain/menu-ai`, `POST /api/food-brain/food-scanner`, `POST /api/food-brain/receipt-scanner`
- `GET /api/food-brain/timeline`, `GET/POST/DELETE /api/food-brain/memories`, `GET /api/food-brain/food-profile`
- `GET /api/food-brain/discover`, `POST /api/food-brain/occasion-planner`, `POST /api/food-brain/food-trip`
- `POST /api/food-brain/smart-grocery`, `POST /api/food-brain/leftover-ai`, `POST /api/food-brain/cook-mode`
- `GET /api/food-brain/budget`, `GET /api/food-brain/analytics`, `GET /api/food-brain/achievements`, `GET /api/food-brain/dining-mode`
- `POST /api/food-brain/command-center`
- `GET /api/admin/ai` & `GET/POST /api/feature-flags`

---

## 5. Security & Cost Optimization
- Input sanitization & parametrized SQL queries via `db.prepare()`.
- Deterministic heuristic fallbacks for LLM calls during offline or degraded network states.
- Request deduplication & telemetry logging in `ai_logs`.
