from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.services.nlp_service import nlp_service
from app.models.mood import MoodAnalysis
from app.schemas.mood_schema import MoodAnalysisRequest, MoodAnalysisOut
import uuid

router = APIRouter(prefix="/mood", tags=["Mood"])

@router.post("/analyze", response_model=MoodAnalysisOut)
def analyze_mood(req: MoodAnalysisRequest, db: Session = Depends(get_db)):
    if not req.input or not req.input.strip():
        raise HTTPException(status_code=400, detail="Mood text input is required")

    analysis = nlp_service.analyze_mood(req.input)
    analysis_id = str(uuid.uuid4())

    db_obj = MoodAnalysis(
        id=analysis_id,
        raw_input=req.input,
        primary_mood=analysis["primary_mood"],
        secondary_mood=analysis.get("secondary_mood"),
        mood_intensity=analysis.get("mood_intensity", 75),
        confidence=analysis["confidence"],
        context=analysis.get("context", []),
        explanation=analysis["explanation"],
        is_safety_trigger=analysis.get("is_safety_trigger", False)
    )
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)

    return db_obj
