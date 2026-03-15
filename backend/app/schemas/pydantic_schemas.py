from pydantic import BaseModel, EmailStr
from uuid import UUID
from datetime import datetime
from typing import Optional, List

# --- Auth ---

class UserRegister(BaseModel):
    email: EmailStr
    name: Optional[str] = None
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserOut(BaseModel):
    id: UUID
    email: str
    name: Optional[str]
    created_at: datetime

    model_config = {"from_attributes": True}

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


# --- Challenges ---

class ChallengeOut(BaseModel):
    id: UUID
    plan_id: UUID
    day_number: int
    title: str
    description: str
    difficulty: Optional[str]
    topic: Optional[str]
    hints: Optional[list[str]]

    model_config = {"from_attributes": True}


# --- Plans ---

class PlanOut(BaseModel):
    id: UUID
    user_id: UUID
    goal: str
    language: Optional[str] = "python"
    duration: int
    created_at: datetime
    challenges: list[ChallengeOut] = []

    model_config = {"from_attributes": True}


# --- Progress ---

class ScorePoint(BaseModel):
    day: int
    score: int


class ProgressOut(BaseModel):
    user_id: UUID
    total_submissions: int
    challenges_attempted: int
    avg_score: Optional[float]
    best_score: Optional[int]
    latest_submission_at: Optional[datetime]
    completion_pct: int = 0
    streak: int = 0
    score_history: List[ScorePoint] = []

    model_config = {"from_attributes": True}