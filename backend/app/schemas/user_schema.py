from pydantic import BaseModel, EmailStr, ConfigDict
from typing import Optional, List
from datetime import datetime

class UserRegister(BaseModel):
    name: str
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    name: str
    email: EmailStr
    role: str
    avatar_url: Optional[str] = None
    streak_days: int = 1
    created_at: datetime

class TokenOut(BaseModel):
    token: str
    user: UserOut

class UserPreferenceUpdate(BaseModel):
    dietary_type: Optional[str] = "no_preference"
    cuisines: Optional[List[str]] = []
    avoid_ingredients: Optional[List[str]] = []
    allergies: Optional[List[str]] = []
    spice_preference: Optional[str] = "medium"
    max_prep_time: Optional[int] = 60
    max_calories: Optional[int] = 1200

class UserPreferenceOut(UserPreferenceUpdate):
    model_config = ConfigDict(from_attributes=True)

    id: str
    user_id: str

