/**
 * Upgraded Multi-Emotion NLP & Context Analyzer for Mood to Food
 * 
 * Features:
 * - Primary & Secondary Mood Detection
 * - Mood Intensity Calculation (0 - 100%)
 * - Multi-Emotion Breakdown
 * - Natural Language Semantic Query Parser (converting queries like "crispy spicy under 20 mins" to filter tags)
 * - Medical & Distress Safety Net (Crisis helpline redirect)
 */

const SAFETY_KEYWORDS = [
  "suicide", "kill myself", "want to die", "end my life", "self harm",
  "hopeless", "severe depression", "deep agony", "cannot go on"
];

const EMOTION_LEXICON = {
  happy: {
    keywords: ["happy", "joy", "joyful", "great", "awesome", "cheerful", "sunny", "good mood", "delighted", "blessed", "upbeat", "celebrate"],
    weight: 1.0,
    explanation: "Looking for vibrant, refreshing, or festive flavors to match your positive mood."
  },
  sad: {
    keywords: ["sad", "down", "unhappy", "gloomy", "heartbroken", "crying", "blue", "lonely", "disappointed", "low", "upset"],
    weight: 1.0,
    explanation: "Selecting warm, comforting, and nurturing foods that offer gentle emotional comfort."
  },
  relaxed: {
    keywords: ["relaxed", "calm", "chill", "peaceful", "cozy", "serene", "tranquil", "unwind", "mellow", "easygoing", "lazy Sunday"],
    weight: 1.0,
    explanation: "Recommending soothing, balanced, and easy-to-enjoy meals for a peaceful moment."
  },
  stressed: {
    keywords: ["stressed", "stressful", "stress", "anxious", "overwhelmed", "long day", "hectic", "deadline", "exhausting", "work", "pressure", "burnout", "tense", "comforting", "comfort", "overworked"],
    weight: 1.0,
    explanation: "Targeting rich, warm comfort foods and hearty soups to help ease daily stress."
  },
  tired: {
    keywords: ["tired", "exhausted", "sleepy", "drained", "fatigued", "low energy", "sluggish", "need energy", "burnout", "no energy", "exhaustion"],
    weight: 1.0,
    explanation: "Highlighting energy-boosting, protein-rich, or nutrient-packed meals to restore vitality."
  },
  excited: {
    keywords: ["excited", "energetic", "hyped", "thrilled", "pumped", "workout", "gym", "celebrating", "party", "adventure", "fresh"],
    weight: 1.0,
    explanation: "Pairing your high energy with vibrant, fresh superfood bowls and zesty flavors."
  },
  angry: {
    keywords: ["angry", "mad", "furious", "frustrated", "annoyed", "irritated", "raging", "venting", "screaming"],
    weight: 1.0,
    explanation: "Matching intense feelings with bold, crunchy, or spicy flavors to provide a satisfying sensory release."
  },
  bored: {
    keywords: ["bored", "boredom", "dull", "nothing to do", "craving something new", "monotonous", "uninspired", "tasteless"],
    weight: 1.0,
    explanation: "Suggesting exciting, street food snacks and unique flavor combinations to spark your palate."
  },
  neutral: {
    keywords: ["neutral", "okay", "fine", "normal", "average", "indifferent", "just hungry"],
    weight: 0.8,
    explanation: "Providing wholesome, popular everyday culinary classics."
  }
};

const INTENSIFIERS = ["very", "extremely", "super", "really", "so", "terribly", "immensely", "deeply", "absolutely", "slightly", "somewhat", "a bit"];
const NEGATIONS = ["not", "never", "don't", "dont", "no", "hardly", "barely"];

class UpgradedNlpEngine {
  analyze(textInput) {
    if (!textInput || typeof textInput !== 'string') {
      return this.fallbackResult("neutral", "No text provided.");
    }

    const cleanText = textInput.toLowerCase().trim();

    // 1. Safety Filter Check
    for (const phrase of SAFETY_KEYWORDS) {
      if (cleanText.includes(phrase)) {
        return {
          detected_mood: "stressed",
          secondary_mood: "tired",
          mood_intensity: 90,
          confidence_score: 95.0,
          context_keywords: ["crisis_support"],
          explanation: "We notice you might be experiencing intense distress. Food can offer warmth, but your safety is what matters most. Please reach out to trusted professionals or call/text 988 for free, confidential 24/7 support.",
          is_safety_trigger: true
        };
      }
    }

    // Direct mood string exact match (e.g., user selected "stressed" pill)
    if (EMOTION_LEXICON[cleanText]) {
      return {
        detected_mood: cleanText,
        secondary_mood: null,
        mood_intensity: 80,
        confidence_score: 90.0,
        context_keywords: [cleanText],
        explanation: EMOTION_LEXICON[cleanText].explanation,
        is_safety_trigger: false
      };
    }

    // Tokenization
    const tokens = cleanText.replace(/[^a-z0-9\s]/g, '').split(/\s+/);
    const scores = {
      happy: 0, sad: 0, relaxed: 0, stressed: 0,
      tired: 0, excited: 0, angry: 0, bored: 0, neutral: 0
    };

    const matchedKeywords = [];
    let intensityModifier = 1.0;

    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i];
      const prevToken = i > 0 ? tokens[i - 1] : "";
      const isNegated = NEGATIONS.includes(prevToken);
      const isIntensified = INTENSIFIERS.includes(prevToken);

      if (isIntensified) {
        if (prevToken === "slightly" || prevToken === "somewhat" || prevToken === "a bit") {
          intensityModifier = 0.7;
        } else {
          intensityModifier = 1.4;
        }
      }

      // Check phrase matches
      if (i < tokens.length - 1) {
        const bigram = `${token} ${tokens[i + 1]}`;
        for (const [mood, data] of Object.entries(EMOTION_LEXICON)) {
          if (data.keywords.includes(bigram)) {
            let pts = isNegated ? -1.5 : 2.0;
            pts *= intensityModifier;
            scores[mood] += pts;
            matchedKeywords.push(bigram);
          }
        }
      }

      // Single token match
      for (const [mood, data] of Object.entries(EMOTION_LEXICON)) {
        if (data.keywords.includes(token)) {
          let pts = isNegated ? -1.0 : 1.2;
          pts *= intensityModifier;
          scores[mood] += pts;
          if (!matchedKeywords.includes(token)) {
            matchedKeywords.push(token);
          }
        }
      }
    }

    // Sort scores to extract Primary and Secondary Moods
    const sortedMoods = Object.entries(scores)
      .sort((a, b) => b[1] - a[1]);

    let primaryMood = sortedMoods[0][1] > 0 ? sortedMoods[0][0] : "neutral";
    let secondaryMood = sortedMoods[1][1] > 0.5 && sortedMoods[1][0] !== primaryMood ? sortedMoods[1][0] : null;

    let topScore = sortedMoods[0][1];
    let confidence = 70.0;
    let intensity = 75;

    if (topScore > 0) {
      confidence = Math.min(96.0, Math.max(65.0, 72.0 + (topScore * 8.5)));
      intensity = Math.min(98, Math.max(40, Math.round(60 + (topScore * 12 * intensityModifier))));
    } else {
      primaryMood = "neutral";
      confidence = 60.0;
      intensity = 50;
    }

    return {
      detected_mood: primaryMood,
      secondary_mood: secondaryMood,
      mood_intensity: intensity,
      confidence_score: +confidence.toFixed(1),
      context_keywords: matchedKeywords.length > 0 ? matchedKeywords : ["general"],
      explanation: EMOTION_LEXICON[primaryMood].explanation,
      is_safety_trigger: false
    };
  }

  /**
   * Natural Language Semantic Search Parser
   * Converts natural text queries like "crispy spicy under 20 mins" into structured search filters
   */
  parseSemanticSearchQuery(query) {
    if (!query) return {};

    const clean = query.toLowerCase();
    const filters = {};

    if (clean.includes("crispy") || clean.includes("fried") || clean.includes("snack")) {
      filters.category = "Street Food";
    }
    if (clean.includes("spicy") || clean.includes("fiery") || clean.includes("hot")) {
      filters.spice_level = "spicy";
    } else if (clean.includes("mild") || clean.includes("sweet")) {
      filters.spice_level = "mild";
    }

    if (clean.includes("veg") || clean.includes("vegetarian")) {
      filters.vegetarian = "true";
    }
    if (clean.includes("vegan")) {
      filters.vegan = "true";
    }

    const timeMatch = clean.match(/under (\d+) min/);
    if (timeMatch) {
      filters.max_prep_time = timeMatch[1];
    }

    if (clean.includes("south indian") || clean.includes("indian")) filters.cuisine = "Indian";
    if (clean.includes("italian") || clean.includes("pasta") || clean.includes("pizza")) filters.cuisine = "Italian";
    if (clean.includes("thai")) filters.cuisine = "Thai";
    if (clean.includes("japanese") || clean.includes("ramen") || clean.includes("sushi")) filters.cuisine = "Japanese";

    filters.search = query;
    return filters;
  }

  fallbackResult(mood, message) {
    return {
      detected_mood: mood,
      secondary_mood: null,
      mood_intensity: 60,
      confidence_score: 65.0,
      context_keywords: ["default"],
      explanation: EMOTION_LEXICON[mood]?.explanation || message,
      is_safety_trigger: false
    };
  }
}

class MoodAnalysisService {
  constructor() {
    this.localEngine = new UpgradedNlpEngine();
  }

  async analyzeMood(input) {
    return this.localEngine.analyze(input);
  }

  analyze(input) {
    return this.localEngine.analyze(input);
  }

  parseSemanticQuery(query) {
    return this.localEngine.parseSemanticSearchQuery(query);
  }
}

module.exports = new MoodAnalysisService();
