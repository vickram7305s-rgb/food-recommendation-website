"""
Hybrid Recommendation Engine for Mood to Food (FastAPI Backend)
"""

DEFAULT_WEIGHTS = {
    "mood": 0.30,
    "diet": 0.20,
    "cuisine": 0.15,
    "history": 0.15,
    "prep": 0.10,
    "rating": 0.05,
    "novelty": 0.05
}

class RecommendationService:
    def recommend(self, foods: list, mood_analysis: dict, preferences: dict = None, feedback_history: list = None, saved_foods: list = None) -> list:
        preferences = preferences or {}
        feedback_history = feedback_history or []
        saved_foods = saved_foods or []

        detected_mood = (mood_analysis.get("primary_mood") or "neutral").lower()
        user_diet = preferences.get("dietary_type", "no_preference")
        user_cuisines = [c.lower() for c in (preferences.get("cuisines") or [])]
        user_allergies = [a.lower() for a in (preferences.get("allergies") or [])]
        user_avoid = [i.lower() for i in (preferences.get("avoid_ingredients") or [])]
        max_prep_time = preferences.get("max_prep_time", 60)
        max_calories = preferences.get("max_calories", 1200)

        saved_ids = set(saved_foods)
        scored_results = []

        for food in foods:
            # ----------------------------------------------------
            # STEP 1: HARD CONSTRAINT FILTERING
            # ----------------------------------------------------
            # 1a. Vegetarian / Vegan Exclusions
            if user_diet == "vegetarian" and not food.vegetarian:
                continue
            if user_diet == "vegan" and not food.vegan:
                continue

            # 1b. Hard Allergy & Avoided Ingredients Exclusion
            food_allergens = [a.lower() for a in (food.allergens or [])]
            food_ingredients = [i.lower() for i in (food.ingredients or [])]

            has_allergy_conflict = any(a in user_allergies for a in food_allergens)
            has_avoid_conflict = any(i in user_avoid for i in food_ingredients)

            if has_allergy_conflict or has_avoid_conflict:
                continue

            # ----------------------------------------------------
            # STEP 2: MULTI-FACTOR WEIGHTED SCORING
            # ----------------------------------------------------
            food_mood_tags = [t.lower() for t in (food.mood_tags or [])]
            mood_score = 100.0 if detected_mood in food_mood_tags else 50.0

            diet_score = 100.0 if user_diet in ["vegetarian", "vegan"] else 80.0
            cuisine_score = 100.0 if (user_cuisines and food.cuisine.lower() in user_cuisines) else 60.0

            history_score = 90.0 if food.id in saved_ids else 70.0
            prep_score = 100.0 if food.preparation_time <= max_prep_time else 60.0
            rating_score = (food.rating / 5.0) * 100.0
            novelty_score = 80.0

            total_score = (
                (mood_score * DEFAULT_WEIGHTS["mood"]) +
                (diet_score * DEFAULT_WEIGHTS["diet"]) +
                (cuisine_score * DEFAULT_WEIGHTS["cuisine"]) +
                (history_score * DEFAULT_WEIGHTS["history"]) +
                (prep_score * DEFAULT_WEIGHTS["prep"]) +
                (rating_score * DEFAULT_WEIGHTS["rating"]) +
                (novelty_score * DEFAULT_WEIGHTS["novelty"])
            )

            final_match = round(min(99.0, max(50.0, total_score)), 1)

            # Why-This Breakdown Reasons
            reasons = []
            if mood_score >= 90:
                reasons.append(f"Matches your {detected_mood.upper()} mood preference")
            if cuisine_score >= 90:
                reasons.append(f"Features your favorite {food.cuisine} cuisine")
            if user_diet != "no_preference" and diet_score >= 90:
                reasons.append(f"Compliant with your {user_diet} preference")
            if prep_score >= 90:
                reasons.append(f"Prepared in under {max_prep_time} mins ({food.preparation_time}m)")
            if not reasons:
                reasons.append(f"Top rated {food.cuisine} dish ({food.rating}★)")

            scored_results.append({
                "food": food,
                "match_score": final_match,
                "match_breakdown": {
                    "mood_score": mood_score,
                    "diet_score": diet_score,
                    "cuisine_score": cuisine_score,
                    "history_score": history_score,
                    "prep_score": prep_score,
                    "rating_score": rating_score,
                    "reasons": reasons
                }
            })

        return sorted(scored_results, key=lambda x: x["match_score"], reverse=True)

recommendation_service = RecommendationService()
