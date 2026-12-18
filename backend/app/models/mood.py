import uuid
from datetime import datetime
from sqlalchemy import Column, String, Integer, Float, Boolean, Text, DateTime, JSON, ForeignKey
from sqlalchemy.orm import relationship
from app.core.database import Base

class MoodAnalysis(Base):
    __tablename__ = "mood_analyses"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    raw_input = Column(Text, nullable=False)
    primary_mood = Column(String(50), nullable=False)
    secondary_mood = Column(String(50), nullable=True)
    mood_intensity = Column(Integer, default=75)
    confidence = Column(Float, nullable=False)
    context = Column(JSON, default=list)
    explanation = Column(Text, nullable=False)
    is_safety_trigger = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="mood_analyses")

class Recommendation(Base):
    __tablename__ = "recommendations"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    mood_analysis_id = Column(String(36), ForeignKey("mood_analyses.id", ondelete="CASCADE"), nullable=False)
    food_id = Column(String(36), ForeignKey("foods.id", ondelete="CASCADE"), nullable=False)
    match_score = Column(Float, nullable=False)
    match_breakdown = Column(JSON, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    food = relationship("Food")

class Feedback(Base):
    __tablename__ = "feedback"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    recommendation_id = Column(String(36), ForeignKey("recommendations.id", ondelete="CASCADE"), nullable=False)
    rating_score = Column(Integer, nullable=False)
    comments = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
