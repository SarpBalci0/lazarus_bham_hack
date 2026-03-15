from uuid import UUID
from datetime import date, timedelta
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from app.models.db_models import Submission, Plan, Challenge
from app.schemas.pydantic_schemas import ProgressOut, ScorePoint


async def compute_progress(user_id: UUID, db: AsyncSession) -> ProgressOut:
    plan_result = await db.execute(
        select(Plan).where(Plan.user_id == user_id).order_by(Plan.created_at.desc()).limit(1)
    )
    plan = plan_result.scalar_one_or_none()

    if not plan:
        return ProgressOut(
            user_id=user_id,
            total_submissions=0,
            challenges_attempted=0,
            avg_score=None,
            best_score=None,
            latest_submission_at=None,
            completion_pct=0,
            streak=0,
            score_history=[],
        )

    plan_challenge_ids = select(Challenge.id).where(Challenge.plan_id == plan.id)

    count_result = await db.execute(
        select(func.count(Challenge.id)).where(Challenge.plan_id == plan.id)
    )
    total_challenges = count_result.scalar() or 0

    agg = await db.execute(
        select(
            func.count(Submission.id).label("total_submissions"),
            func.count(Submission.challenge_id.distinct()).label("challenges_attempted"),
            func.avg(Submission.score).label("avg_score"),
            func.max(Submission.score).label("best_score"),
            func.max(Submission.submitted_at).label("latest_submission_at"),
        )
        .where(Submission.user_id == user_id)
        .where(Submission.challenge_id.in_(plan_challenge_ids))
    )
    row = agg.one()

    challenges_attempted = row.challenges_attempted or 0
    completion_pct = (
        min(round(challenges_attempted / total_challenges * 100), 100) if total_challenges else 0
    )

    dates_result = await db.execute(
        select(func.date(Submission.submitted_at).label("day"))
        .where(Submission.user_id == user_id)
        .where(Submission.challenge_id.in_(plan_challenge_ids))
        .distinct()
        .order_by(func.date(Submission.submitted_at).desc())
    )
    submission_days = {r.day for r in dates_result}

    streak = 0
    check = date.today()
    while check in submission_days:
        streak += 1
        check -= timedelta(days=1)

    history_result = await db.execute(
        select(
            Challenge.day_number,
            func.max(Submission.score).label("score"),
        )
        .join(Challenge, Submission.challenge_id == Challenge.id)
        .where(Submission.user_id == user_id)
        .where(Submission.challenge_id.in_(plan_challenge_ids))
        .group_by(Challenge.day_number)
        .order_by(Challenge.day_number)
    )
    score_history = [
        ScorePoint(day=r.day_number, score=r.score)
        for r in history_result
        if r.score is not None
    ]

    return ProgressOut(
        user_id=user_id,
        total_submissions=row.total_submissions or 0,
        challenges_attempted=challenges_attempted,
        avg_score=float(row.avg_score) if row.avg_score is not None else None,
        best_score=row.best_score,
        latest_submission_at=row.latest_submission_at,
        completion_pct=completion_pct,
        streak=streak,
        score_history=score_history,
    )
