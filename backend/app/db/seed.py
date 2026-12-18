"""
Database Seed Script for Mood to Food FastAPI Backend
"""

import uuid
from sqlalchemy.orm import Session
from app.core.database import SessionLocal, engine, Base
from app.models.food import Food

SAMPLE_FOODS = [
    {
        "name": "Creamy Truffle Mushroom Risotto",
        "description": "Rich Arborio rice simmered with wild mushrooms, white truffle oil, and grated Parmesan.",
        "image_url": "https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?auto=format&fit=crop&w=800&q=80",
        "category": "Comfort Food",
        "cuisine": "Italian",
        "meal_type": "Dinner",
        "mood_tags": ["stressed", "relaxed", "sad"],
        "ingredients": ["Arborio Rice", "Wild Mushrooms", "White Truffle Oil", "Parmesan Cheese", "Garlic", "Vegetable Broth"],
        "calories": 540,
        "protein": 14,
        "carbs": 68,
        "fat": 22,
        "vegetarian": True,
        "vegan": False,
        "spice_level": "none",
        "allergens": ["dairy"],
        "preparation_time": 35,
        "recipe_steps": ["Sauté shallots & garlic.", "Toast Arborio rice.", "Simmer with broth ladles.", "Fold Parmesan & truffle oil."]
    },
    {
        "name": "Warm Golden Turmeric Dal Tadka",
        "description": "Hearty yellow lentils simmered with turmeric, ginger, and garlic, tempered with cumin ghee.",
        "image_url": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
        "category": "Comfort Food",
        "cuisine": "Indian",
        "meal_type": "Dinner",
        "mood_tags": ["stressed", "tired", "sad", "relaxed"],
        "ingredients": ["Yellow Lentils", "Turmeric", "Cumin Seeds", "Ginger", "Garlic", "Ghee", "Tomatoes"],
        "calories": 320,
        "protein": 18,
        "carbs": 48,
        "fat": 8,
        "vegetarian": True,
        "vegan": True,
        "spice_level": "mild",
        "allergens": [],
        "preparation_time": 25,
        "recipe_steps": ["Boil yellow dal with turmeric.", "Prepare cumin & tomato ghee tempering.", "Pour over dal and serve warm."]
    },
    {
        "name": "Classic Homemade Macaroni & Cheese",
        "description": "Elbow macaroni enveloped in velvety Cheddar and Gruyère cheese sauce baked to golden perfection.",
        "image_url": "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=800&q=80",
        "category": "Comfort Food",
        "cuisine": "American",
        "meal_type": "Lunch",
        "mood_tags": ["stressed", "sad", "tired"],
        "ingredients": ["Elbow Macaroni", "Sharp Cheddar", "Gruyère Cheese", "Whole Milk", "Butter", "Flour"],
        "calories": 620,
        "protein": 24,
        "carbs": 65,
        "fat": 30,
        "vegetarian": True,
        "vegan": False,
        "spice_level": "none",
        "allergens": ["dairy", "gluten"],
        "preparation_time": 30,
        "recipe_steps": ["Boil macaroni.", "Make butter flour roux & add milk.", "Melt cheeses and bake 15 mins."]
    },
    {
        "name": "Steaming Tonkotsu Ramen",
        "description": "Rich pork broth with springy noodles, chashu pork belly, soft ajitsuke egg, and bamboo shoots.",
        "image_url": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80",
        "category": "Hearty Soup",
        "cuisine": "Japanese",
        "meal_type": "Dinner",
        "mood_tags": ["tired", "stressed", "sad"],
        "ingredients": ["Ramen Noodles", "Pork Belly Chashu", "Ajitsuke Soft Egg", "Bamboo Shoots", "Green Onions", "Nori"],
        "calories": 680,
        "protein": 32,
        "carbs": 72,
        "fat": 28,
        "vegetarian": False,
        "vegan": False,
        "spice_level": "mild",
        "allergens": ["gluten", "soy", "egg"],
        "preparation_time": 40,
        "recipe_steps": ["Heat rich bone broth.", "Boil noodles.", "Assemble noodles in bowl with broth, chashu, and halved soft egg."]
    },
    {
        "name": "Vibrant Acai Superfood Bowl",
        "description": "Organic acai puree blended with frozen berries, topped with chia seeds, strawberries, kiwi, and coconut.",
        "image_url": "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=800&q=80",
        "category": "Energy Booster",
        "cuisine": "Brazilian",
        "meal_type": "Breakfast",
        "mood_tags": ["happy", "excited", "relaxed"],
        "ingredients": ["Acai Puree", "Banana", "Blueberries", "Chia Seeds", "Coconut Flakes", "Almond Milk"],
        "calories": 340,
        "protein": 8,
        "carbs": 56,
        "fat": 10,
        "vegetarian": True,
        "vegan": True,
        "spice_level": "none",
        "allergens": ["nuts"],
        "preparation_time": 10,
        "recipe_steps": ["Blend frozen acai with banana & almond milk.", "Pour in bowl.", "Top with chia, berries, and coconut flakes."]
    }
]

def seed_db():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        count = db.query(Food).count()
        if count == 0:
            for item in SAMPLE_FOODS:
                food = Food(
                    id=str(uuid.uuid4()),
                    name=item["name"],
                    description=item["description"],
                    image_url=item["image_url"],
                    category=item["category"],
                    cuisine=item["cuisine"],
                    meal_type=item["meal_type"],
                    mood_tags=item["mood_tags"],
                    ingredients=item["ingredients"],
                    calories=item["calories"],
                    protein=item["protein"],
                    carbs=item["carbs"],
                    fat=item["fat"],
                    vegetarian=item["vegetarian"],
                    vegan=item["vegan"],
                    spice_level=item["spice_level"],
                    allergens=item["allergens"],
                    preparation_time=item["preparation_time"],
                    recipe_steps=item["recipe_steps"]
                )
                db.add(food)
            db.commit()
            print(f"✅ Seeded {len(SAMPLE_FOODS)} initial food items into database.")
    finally:
        db.close()

if __name__ == "__main__":
    seed_db()
