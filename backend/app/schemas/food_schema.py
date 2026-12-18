from pydantic import BaseModel, ConfigDict
from typing import Optional, List
from datetime import datetime

class FoodBase(BaseModel):
    name: str
    description: str
    image_url: str
    category: str
    cuisine: str
    meal_type: str
    mood_tags: List[str]
    ingredients: List[str]
    calories: int
    protein: int
    carbs: int
    fat: int
    fiber: int = 5
    vegetarian: bool = False
    vegan: bool = False
    spice_level: str = "medium"
    allergens: List[str] = []
    preparation_time: int
    difficulty: str = "medium"
    price_range: str = "$$"
    rating: float = 4.5
    popularity_score: int = 50
    recipe_steps: List[str] = []
    nutritional_notes: Optional[str] = None

class FoodCreate(FoodBase):
    pass

class FoodOut(FoodBase):
    model_config = ConfigDict(from_attributes=True)

    id: str
    created_at: datetime


class FoodPagination(BaseModel):
    foods: List[FoodOut]
    total_items: int
    total_pages: int
    current_page: int
    limit: int
