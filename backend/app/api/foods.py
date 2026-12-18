from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import Optional, List
from app.core.database import get_db
from app.models.food import Food, SavedFood
from app.schemas.food_schema import FoodOut, FoodPagination
import math

router = APIRouter(prefix="/foods", tags=["Foods"])

@router.get("", response_model=FoodPagination)
def get_foods(
    cuisine: Optional[str] = None,
    meal_type: Optional[str] = None,
    category: Optional[str] = None,
    vegetarian: Optional[bool] = None,
    vegan: Optional[bool] = None,
    max_prep_time: Optional[int] = None,
    search: Optional[str] = None,
    page: int = 1,
    limit: int = 20,
    db: Session = Depends(get_db)
):
    query = db.query(Food)

    if cuisine:
        query = query.filter(Food.cuisine.ilike(f"%{cuisine}%"))
    if meal_type:
        query = query.filter(Food.meal_type.ilike(f"%{meal_type}%"))
    if category:
        query = query.filter(Food.category.ilike(f"%{category}%"))
    if vegetarian is True:
        query = query.filter(Food.vegetarian == True)
    if vegan is True:
        query = query.filter(Food.vegan == True)
    if max_prep_time:
        query = query.filter(Food.preparation_time <= max_prep_time)
    if search:
        term = f"%{search.lower().strip()}%"
        query = query.filter(Food.name.ilike(term) | Food.description.ilike(term))

    total = query.count()
    offset = (page - 1) * limit
    foods = query.order_by(Food.popularity_score.desc(), Food.rating.desc()).offset(offset).limit(limit).all()

    return {
        "foods": foods,
        "total_items": total,
        "total_pages": math.ceil(total / limit) if total > 0 else 1,
        "current_page": page,
        "limit": limit
    }

@router.get("/{food_id}", response_model=FoodOut)
def get_food_by_id(food_id: str, db: Session = Depends(get_db)):
    food = db.query(Food).filter(Food.id == food_id).first()
    if not food:
        raise HTTPException(status_code=404, detail="Food item not found")
    return food
