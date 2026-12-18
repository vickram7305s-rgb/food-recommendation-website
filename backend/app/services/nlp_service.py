"""
Modular Emotion NLP Engine for Mood to Food (FastAPI Backend)
"""

SAFETY_KEYWORDS = [
    "suicide", "kill myself", "want to die", "end my life", "self harm",
    "hopeless", "severe depression", "deep agony", "cannot go on"
]

EMOTION_LEXICON = {
    "happy": {
        "keywords": ["happy", "joy", "joyful", "great", "awesome", "cheerful", "sunny", "good mood", "delighted", "blessed", "upbeat", "celebrate"],
        "explanation": "Looking for vibrant, refreshing, or festive flavors to match your positive mood."
    },
    "sad": {
        "keywords": ["sad", "down", "unhappy", "gloomy", "heartbroken", "crying", "blue", "lonely", "disappointed", "low", "upset"],
        "explanation": "Selecting warm, comforting, and nurturing foods that offer gentle emotional comfort."
    },
    "relaxed": {
        "keywords": ["relaxed", "calm", "chill", "peaceful", "cozy", "serene", "tranquil", "unwind", "mellow", "easygoing", "lazy sunday"],
        "explanation": "Recommending soothing, balanced, and easy-to-enjoy meals for a peaceful moment."
    },
    "stressed": {
        "keywords": ["stressed", "stressful", "stress", "anxious", "overwhelmed", "long day", "hectic", "deadline", "exhausting", "work", "pressure", "burnout", "tense", "comforting", "comfort", "overworked"],
        "explanation": "Targeting rich, warm comfort foods and hearty soups to help ease daily stress."
    },
    "tired": {
        "keywords": ["tired", "exhausted", "sleepy", "drained", "fatigued", "low energy", "sluggish", "need energy", "burnout", "no energy", "exhaustion"],
        "explanation": "Highlighting energy-boosting, protein-rich, or nutrient-packed meals to restore vitality."
    },
    "excited": {
        "keywords": ["excited", "energetic", "hyped", "thrilled", "pumped", "workout", "gym", "celebrating", "party", "adventure", "fresh"],
        "explanation": "Pairing your high energy with vibrant, fresh superfood bowls and zesty flavors."
    },
    "angry": {
        "keywords": ["angry", "mad", "furious", "frustrated", "annoyed", "irritated", "raging", "venting", "screaming"],
        "explanation": "Matching intense feelings with bold, crunchy, or spicy flavors to provide a satisfying sensory release."
    },
    "bored": {
        "keywords": ["bored", "boredom", "dull", "nothing to do", "craving something new", "monotonous", "uninspired", "tasteless"],
        "explanation": "Suggesting exciting, street food snacks and unique flavor combinations to spark your palate."
    },
    "neutral": {
        "keywords": ["neutral", "okay", "fine", "normal", "average", "indifferent", "just hungry"],
        "explanation": "Providing wholesome, popular everyday culinary classics."
    }
}

INTENSIFIERS = ["very", "extremely", "super", "really", "so", "terribly", "immensely", "deeply", "absolutely", "slightly", "somewhat", "a bit"]
NEGATIONS = ["not", "never", "don't", "dont", "no", "hardly", "barely"]

class NLPService:
    def analyze_mood(self, text_input: str) -> dict:
        if not text_input or not isinstance(text_input, str):
            return self._fallback_result("neutral", "No text provided.")

        clean_text = text_input.lower().strip()

        # 1. Safety Filter Check
        for phrase in SAFETY_KEYWORDS:
            if phrase in clean_text:
                return {
                    "primary_mood": "stressed",
                    "secondary_mood": "tired",
                    "mood_intensity": 90,
                    "confidence": 0.95,
                    "context": ["crisis_support"],
                    "explanation": "We notice you might be experiencing intense distress. Food can offer warmth, but your safety is what matters most. Please reach out to trusted professionals or call/text 988 for free, confidential 24/7 support.",
                    "is_safety_trigger": True
                }

        # Exact match
        if clean_text in EMOTION_LEXICON:
            return {
                "primary_mood": clean_text,
                "secondary_mood": None,
                "mood_intensity": 80,
                "confidence": 0.90,
                "context": [clean_text],
                "explanation": EMOTION_LEXICON[clean_text]["explanation"],
                "is_safety_trigger": False
            }

        tokens = clean_text.replace(",", " ").replace(".", " ").split()
        scores = {mood: 0.0 for mood in EMOTION_LEXICON}
        matched_keywords = []

        for i, token in enumerate(tokens):
            prev_token = tokens[i - 1] if i > 0 else ""
            is_negated = prev_token in NEGATIONS
            is_intensified = prev_token in INTENSIFIERS

            multiplier = 1.4 if is_intensified else 1.0
            if prev_token in ["slightly", "somewhat", "a bit"]:
                multiplier = 0.7

            for mood, data in EMOTION_LEXICON.items():
                if token in data["keywords"]:
                    pts = -1.0 if is_negated else 1.2
                    scores[mood] += pts * multiplier
                    if token not in matched_keywords:
                        matched_keywords.append(token)

        sorted_moods = sorted(scores.items(), key=lambda x: x[1], reverse=True)
        primary = sorted_moods[0][0] if sorted_moods[0][1] > 0 else "neutral"
        secondary = sorted_moods[1][0] if sorted_moods[1][1] > 0.5 and sorted_moods[1][0] != primary else None

        top_score = sorted_moods[0][1]
        confidence = min(0.96, max(0.65, 0.72 + (top_score * 0.08))) if top_score > 0 else 0.60
        intensity = min(98, max(40, int(60 + top_score * 10))) if top_score > 0 else 50

        return {
            "primary_mood": primary,
            "secondary_mood": secondary,
            "mood_intensity": intensity,
            "confidence": round(confidence, 2),
            "context": matched_keywords if matched_keywords else ["general"],
            "explanation": EMOTION_LEXICON[primary]["explanation"],
            "is_safety_trigger": False
        }

    def _fallback_result(self, mood: str, message: str) -> dict:
        return {
            "primary_mood": mood,
            "secondary_mood": None,
            "mood_intensity": 60,
            "confidence": 0.65,
            "context": ["default"],
            "explanation": EMOTION_LEXICON.get(mood, {}).get("explanation", message),
            "is_safety_trigger": False
        }

nlp_service = NLPService()
