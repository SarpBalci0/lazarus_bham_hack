from uuid import UUID
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.db_models import Plan, Challenge
from app.ai.client import chat_completion
from app.ai.prompts import PLAN_SYSTEM, plan_user_prompt
from app.ai.parser import parse_json_response


async def generate_and_save_plan(user_id: UUID, goal: str, db: AsyncSession) -> tuple[Plan, str]:
    """
    Calls Claude to generate a 30-day plan, saves it to the DB.
    Returns (plan, reply_text).
    """
    raw = chat_completion(PLAN_SYSTEM, plan_user_prompt(goal))
    data = parse_json_response(raw)

    plan = Plan(user_id=user_id, goal=goal, duration=30)
    db.add(plan)
    await db.flush()  # get plan.id before adding challenges

    for c in data["challenges"]:
        challenge = Challenge(
            plan_id=plan.id,
            day_number=c["day_number"],
            title=c["title"],
            description=c["description"],
            difficulty=c.get("difficulty", "medium"),
            topic=c.get("topic"),
            hints=c.get("hints", []),
        )
        db.add(challenge)

    await db.commit()
    await db.refresh(plan)
    return plan, data.get("reply", "Your plan is ready!")
