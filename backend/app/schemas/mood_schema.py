from pydantic import BaseModel, ConfigDict
from typing import Optional, List
from datetime import datetime

class MoodAnalysisRequest(BaseModel):
    input: str

class MoodAnalysisOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    raw_input: str
    primary_mood: str
    secondary_mood: Optional[str] = None
    mood_intensity: int = 75
    confidence: float
    context: List[str] = []
    explanation: str
    is_safety_trigger: bool = False
    created_at: datetime

