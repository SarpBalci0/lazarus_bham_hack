from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.database.connection import get_db
from app.models.db_models import User, Challenge, Submission
from app.services.auth_service import get_current_user
from app.services.eval_service import evaluate_code, generate_reference_solution

router = APIRouter(tags=["submissions"])


class SubmissionRequest(BaseModel):
    challenge_id: UUID
    user_id: UUID
    code: str
    language: str = "python"


class SubmissionResponse(BaseModel):
    score: int
    comment: str
    reference_solution: str | None = None


@router.post("/submissions", response_model=SubmissionResponse)
async def create_submission(
    body: SubmissionRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    if body.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="user_id mismatch")

    result = await db.execute(select(Challenge).where(Challenge.id == body.challenge_id))
    challenge = result.scalar_one_or_none()
    if not challenge:
        raise HTTPException(status_code=404, detail="Challenge not found")

    feedback = evaluate_code(
        challenge.title,
        challenge.description,
        body.code,
        body.language,
    )
    score = int(feedback.get("score", 0))
    comment = feedback.get("comment", "")
    reference_solution = generate_reference_solution(
        challenge.title,
        challenge.description,
        body.language,
    )

    submission = Submission(
        challenge_id=body.challenge_id,
        user_id=current_user.id,
        code=body.code,
        language=body.language,
        score=score,
        feedback=comment,
    )
    db.add(submission)
    await db.commit()

    return SubmissionResponse(
        score=score,
        comment=comment,
        reference_solution=reference_solution or None,
    )
