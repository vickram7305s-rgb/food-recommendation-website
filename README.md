# Mood to Food 🍲✨

> **“Your mood speaks. Your food follows.”**

An intelligent, full-stack, AI-powered food discovery platform that translates your emotional state, natural language input, dietary preferences, and nutritional needs into personalized culinary recommendations.

---

## 🌟 Product Vision & Features

- **Natural Language Emotion NLP**: Express your current state in your own words (*"I had a long stressful day at work and need comfort"*) or pick a quick mood tag. The modular NLP classifier extracts underlying emotions, confidence scores, and context keywords.
- **Transparent Multi-Factor Recommendation Engine**: Scores foods dynamically based on:
  1. Mood Compatibility (35%)
  2. Dietary Compliance (20% - Hard exclusion + compliance bonus)
  3. Cuisine Preference (15%)
  4. Personal History & Feedback (15%)
  5. Nutritional Fit & Prep Time (10%)
  6. Rating & Popularity (5%)
- **Hard Dietary & Allergen Protection**: Strictly eliminates non-compliant foods (Vegetarian, Vegan, Allergen conflicts) before scoring.
- **Transparent "Why This?" Reasoning**: Provides human-readable breakdowns explaining exact match factors for every recommended dish.
- **Rich Food Catalog & Recipe View**: 50+ seed food items with nutritional macro breakdowns, ingredient checklists, step-by-step recipes, spice levels, and similar food recommendations.
- **Personal Mood to Food Journey**: Recharts-powered interactive analytics dashboard visualizing mood frequency, top categories, and history timeline.
- **Responsible AI & Non-Medical Commitment**: Explicit safety filters for crisis inputs with direct helpline support (988), strictly framing recommendations as mood-associated taste preferences.
- **Modern Startup UI/UX**: Premium aesthetic with warm gradients, soft glassmorphism, mobile-first responsiveness, and dark mode support.

---

## 🏗️ System Architecture

```
+-----------------------------------------------------------------------------------+
|                                  CLIENT LAYER                                     |
|  +-----------------------------------------------------------------------------+  |
|  |                          React 18 + Vite Frontend                           |  |
|  |  +---------------------+  +---------------------+  +---------------------+  |  |
|  |  |   Landing & Hero    |  |  Mood Input & NLP   |  |   Recommendations   |  |  |
|  |  +---------------------+  +---------------------+  +---------------------+  |  |
|  |  |    Food Details     |  |   Mood Journey/Stats|  | User/Admin Dashboard|  |  |
|  |  +---------------------+  +---------------------+  +---------------------+  |  |
|  |  +-----------------------------------------------------------------------+  |  |
|  |  | Context & State Management (AuthContext, MoodContext, ThemeContext)  |  |  |
|  |  +-----------------------------------------------------------------------+  |  |
|  +-----------------------------------------------------------------------------+  |
+------------------------------------------|----------------------------------------+
                                           | HTTP REST / JSON API
+------------------------------------------v----------------------------------------+
|                                  SERVER LAYER                                     |
|  +-----------------------------------------------------------------------------+  |
|  |                            Node.js + Express API                            |  |
|  |  +-------------------+  +-------------------+  +-------------------------+  |  |
|  |  |  Auth Middleware  |  |  Mood Analysis    |  |  Recommendation Engine  |  |  |
|  |  |    (JWT Auth)     |  |  (Modular NLP)    |  |   (Scoring & Weights)   |  |  |
|  |  +-------------------+  +-------------------+  +-------------------------+  |  |
|  |  |   Food Controller |  |  User Controller  |  |   Feedback Controller   |  |  |
|  |  +-------------------+  +-------------------+  +-------------------------+  |  |
|  +---------------------------------------|-------------------------------------+  |
+------------------------------------------|----------------------------------------+
                                           | Native SQL Interface
+------------------------------------------v----------------------------------------+
|                                  DATA LAYER                                       |
|  +-----------------------------------------------------------------------------+  |
|  |                     Node.js Native `node:sqlite` DB                         |  |
|  |  [Users] [FoodItems] [MoodAnalysis] [Recommendations] [Feedback] [Saved]   |  |
|  +-----------------------------------------------------------------------------+  |
+-----------------------------------------------------------------------------------+
```

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 18, Vite, Tailwind CSS, Lucide Icons, Recharts |
| **Backend** | Node.js v24, Express.js REST API |
| **Database** | Embedded Native `node:sqlite` |
| **Security** | JWT Tokens, bcryptjs Password Hashing |
| **AI/NLP** | Modular Emotion & Context Classifier |

---

## 🧮 Recommendation Algorithm Formula

$$\text{Match Score} = 0.35 \cdot S_{\text{mood}} + 0.20 \cdot S_{\text{diet}} + 0.15 \cdot S_{\text{cuisine}} + 0.15 \cdot S_{\text{history}} + 0.10 \cdot S_{\text{nutrition}} + 0.05 \cdot S_{\text{rating}}$$

---

## 🚀 Quick Start & Running Locally

### 1. Prerequisites
- Node.js v22.5+ or Node.js v24 (which includes native `node:sqlite`)

### 2. Installation & Running

```bash
# Clone repository
git clone https://github.com/your-username/mood-to-food.git
cd mood-to-food

# Install all dependencies (Server + Client)
npm run install:all

# Seed database with 50+ rich culinary items
npm run seed

# Run backend test suite
npm test

# Start full-stack development environment (Server on :5000, Client on :3000)
npm run dev
```

---

## 🧪 Testing

```bash
npm test --prefix server
```

Runs backend unit tests covering NLP emotion classification, confidence scoring, safety keyword triggers, hard constraint dietary filtering, and weighted recommendation scoring.

---

## 📄 License
Designed & Developed as a developer portfolio project. Open source under the MIT License.
