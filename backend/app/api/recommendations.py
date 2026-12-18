from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.models.food import Food
from app.models.mood import MoodAnalysis, Recommendation
from app.schemas.recommendation_schema import RecommendationRequest, RecommendationOut
from app.services.recommendation_service import recommendation_service
import uuid

router = APIRouter(prefix="/recommendations", tags=["Recommendations"])

@router.post("", response_model=List[RecommendationOut])
def get_recommendations(req: RecommendationRequest, db: Session = Depends(get_db)):
    mood_analysis = db.query(MoodAnalysis).filter(MoodAnalysis.id == req.mood_analysis_id).first()
    if not mood_analysis:
        raise HTTPException(status_code=404, detail="Mood analysis record not found")

    all_foods = db.query(Food).all()

    analysis_dict = {
        "primary_mood": mood_analysis.primary_mood,
        "confidence": mood_analysis.confidence
    }

    scored_results = recommendation_service.recommend(
        foods=all_foods,
        mood_analysis=analysis_dict,
        preferences=req.override_preferences or {}
    )

    top_12 = scored_results[:12]
    out_list = []

    for item in top_12:
        rec_id = str(uuid.uuid4())
        db_rec = Recommendation(
            id=rec_id,
            mood_analysis_id=mood_analysis.id,
            food_id=item["food"].id,
            match_score=item["match_score"],
            match_breakdown=item["match_breakdown"]
        )
        db.add(db_rec)
        out_list.append({
            "recommendation_id": rec_id,
            "food": item["food"],
            "match_score": item["match_score"],
            "match_breakdown": item["match_breakdown"]
        })

    db.commit()
    return out_list
