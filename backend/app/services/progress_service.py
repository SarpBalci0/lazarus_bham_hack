from uuid import UUID
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from app.models.db_models import Submission
from app.schemas.pydantic_schemas import ProgressOut


async def compute_progress(user_id: UUID, db: AsyncSession) -> ProgressOut:
    result = await db.execute(
        select(
            func.count(Submission.id).label("total_submissions"),
            func.count(Submission.challenge_id.distinct()).label("challenges_attempted"),
            func.avg(Submission.score).label("avg_score"),
            func.max(Submission.score).label("best_score"),
            func.max(Submission.submitted_at).label("latest_submission_at"),
        ).where(Submission.user_id == user_id)
    )
    row = result.one()

    return ProgressOut(
        user_id=user_id,
        total_submissions=row.total_submissions or 0,
        challenges_attempted=row.challenges_attempted or 0,
        avg_score=float(row.avg_score) if row.avg_score is not None else None,
        best_score=row.best_score,
        latest_submission_at=row.latest_submission_at,
    )
