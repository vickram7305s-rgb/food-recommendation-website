import uuid
from datetime import datetime
from sqlalchemy import Column, String, Integer, Float, Boolean, Text, DateTime, JSON, ForeignKey
from sqlalchemy.orm import relationship
from app.core.database import Base

class Food(Base):
    __tablename__ = "foods"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    name = Column(String(150), nullable=False, index=True)
    description = Column(Text, nullable=False)
    image_url = Column(String(255), nullable=False)
    category = Column(String(50), nullable=False)
    cuisine = Column(String(50), nullable=False, index=True)
    meal_type = Column(String(50), nullable=False)
    mood_tags = Column(JSON, nullable=False)
    ingredients = Column(JSON, nullable=False)
    calories = Column(Integer, nullable=False)
    protein = Column(Integer, nullable=False)
    carbs = Column(Integer, nullable=False)
    fat = Column(Integer, nullable=False)
    fiber = Column(Integer, default=5)
    vegetarian = Column(Boolean, default=False)
    vegan = Column(Boolean, default=False)
    spice_level = Column(String(20), default="medium")
    allergens = Column(JSON, default=list)
    preparation_time = Column(Integer, nullable=False)
    difficulty = Column(String(20), default="medium")
    price_range = Column(String(10), default="$$")
    rating = Column(Float, default=4.5)
    popularity_score = Column(Integer, default=50)
    recipe_steps = Column(JSON, default=list)
    nutritional_notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class SavedFood(Base):
    __tablename__ = "saved_foods"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    food_id = Column(String(36), ForeignKey("foods.id", ondelete="CASCADE"), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="saved_foods")
    food = relationship("Food")

class PantryItem(Base):
    __tablename__ = "pantry_items"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    ingredient_name = Column(String(100), nullable=False)
    quantity = Column(Integer, default=1)
    unit = Column(String(20), default="pcs")
    created_at = Column(DateTime, default=datetime.utcnow)

class MealPlan(Base):
    __tablename__ = "meal_plans"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    title = Column(String(150), nullable=False)
    plan_data = Column(JSON, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
