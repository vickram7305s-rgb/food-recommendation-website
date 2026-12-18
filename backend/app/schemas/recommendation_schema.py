from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from app.schemas.food_schema import FoodOut

class RecommendationRequest(BaseModel):
    mood_analysis_id: str
    override_preferences: Optional[Dict[str, Any]] = None

class RecommendationOut(BaseModel):
    recommendation_id: str
    food: FoodOut
    match_score: float
    match_breakdown: Dict[str, Any]
