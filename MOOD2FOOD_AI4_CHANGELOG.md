# Mood2Food AI 4.0 — Changelog

## [4.0.0] - 2026-09-17

### Added
- **Food Brain 4.0**: Expanded `foodBrain.js` to 18 core modular engines (Mood, Taste, Craving, Budget, Weather, Time, Learning, Nutrition, Health Preference, Social Dining, Restaurant Intelligence, Occasion, Context, Personalization, Recommendation Ranking, Food Discovery, Decision, Explainability).
- **AI Daily Food Planner (`/daily-food-plan`)**: 5-meal complete day optimizer with budget, cuisine, and macro balancing.
- **AI Weekly Food Planner (`/weekly-food-plan`)**: 7-day culinary itinerary with meal locks, variety score, and ingredient export to grocery list.
- **Smart Craving Prediction 2.0 (`/craving-center`)**: Weather/time/mood-based craving estimates with feedback loop (👍/👎/🔄).
- **Interactive "What Should I Eat?" Flow**: 6-step conversational decision tree with instant recommendations & "WHY" explanations.
- **AI Food Companion (`/food-companion`)**: Conversational AI assistant asking follow-up questions & executing structured food actions.
- **AI Restaurant Intelligence (`/restaurant-intelligence`) & Comparison (`/compare-restaurants`)**: Ambiance scoring, suitability radar, and trade-off analysis.
- **AI Menu Intelligence (`/menu-ai`)**: OCR menu scanning & multi-factor filtering.
- **AI Food Photo Scanner (`/food-scanner`)**: Visual dish identification, ingredient extraction, and macro estimates.
- **AI Receipt Scanner (`/receipt-scanner`)**: OCR item extraction and verified order logging.
- **Personal Food Timeline (`/food-timeline`)**: Visual journey tracking (Mood → Craving → Rec → Restaurant → Order → Rating).
- **Food Memory 2.0 (`/ai-memory`)**: Explicit, Learned, and Temporary memory tier separation.
- **AI Food Profile (`/food-profile`)**: Visual taste DNA breakdown ("How the AI understands your taste").
- **Food Exploration (`/discover`) & Surprise Mode (`/surprise-me`)**: Novelty discovery & safe surprise picks.
- **Social Dining (`/group-dining`) & Bill Splitter (`/split-bill`)**: Multi-user consensus matching & receipt splitter.
- **AI Date / Occasion Planner (`/occasion-planner`)**: Event concierge for dates, birthdays, and business dinners.
- **AI Food Trip Planner (`/food-trip`)**: Destination food itineraries.
- **Smart Grocery (`/smart-grocery`) & Leftover AI (`/leftover-ai`)**: Pantry ingredient recipe generator and categorized shopping list.
- **Cooking Assistant Mode (`/cook-mode`)**: Step-by-step recipe assistant with timers.
- **Personal Analytics (`/food-analytics`), Budget (`/food-budget`) & Achievements (`/food-achievements`)**.
- **Real-Time Dining Mode (`/dining-mode`)**: In-restaurant live order status & tab tracking.
- **Global AI Command Center (`/ai-command-center`)**: Natural language prompt orchestrator.
- **Admin AI Dashboard (`/admin/ai`)**: AI Observability logs & feature flag management.

### Changed
- Upgraded `database.js` to add `food_memories_v2`, `craving_predictions`, `daily_food_plans`, `weekly_food_plans`, `food_trips`, `ai_logs`, `feature_flags`, `receipt_scans`.
- Upgraded `Home.jsx` to **Home Dashboard 4.0** with context-aware greeting, Craving Prediction hero, and AI 4.0 Command Hub.
