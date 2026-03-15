from uuid import UUID
import re
from sqlalchemy.ext.asyncio import AsyncSession
from json import JSONDecodeError
from app.models.db_models import Plan, Challenge
from app.ai.client import chat_completion
from app.ai.prompts import PLAN_SYSTEM, plan_user_prompt
from app.ai.parser import parse_json_response


_GOAL_KEYWORDS = {
    "python",
    "c#",
    "c sharp",
    "javascript",
    "js",
    "typescript",
    "java",
    "golang",
    "go",
    "rust",
    "sql",
    "react",
    "node",
    "backend",
    "frontend",
    "fullstack",
    "algorithms",
    "data structures",
    "leetcode",
    "programming",
    "code",
    "coding",
    "software",
    "development",
    "learn",
    "unity",
    "web",
    "app",
    "game",
    "api",
    "cpp",
    "c++",
}


def _extract_requested_days(text: str) -> int:
    match = re.search(r"(\d+)\s*(?:day|days)", text, re.IGNORECASE)
    if not match:
        return 30
    days = int(match.group(1))
    return max(1, min(days, 90))


def _extract_daily_hours(text: str) -> float:
    patterns = [
        r"(\d+(?:[\.,]\d+)?)\s*(?:hour|hours|hr|hrs|h)\b",
        r"(\d+(?:[\.,]\d+)?)\s*(?:hours?\s*(?:per|a|each)\s*day)",
    ]
    for pattern in patterns:
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            raw = match.group(1).replace(",", ".")
            try:
                hours = float(raw)
                return max(0.25, min(hours, 12.0))
            except ValueError:
                continue
    return 2.0


def _is_valid_goal(text: str) -> bool:
    normalized = text.lower().strip()
    if len(normalized) < 3:
        return False
    return any(keyword in normalized for keyword in _GOAL_KEYWORDS)


def _fallback_reply() -> str:
    return (
        "I didn't quite understand that. Could you tell me what you'd like to learn?\n"
        "Example: \"I want to learn C# with Unity, 20 days and 2 hours per day\"."
    )


async def generate_and_save_plan(user_id: UUID, goal: str, db: AsyncSession) -> tuple[Plan | None, str]:
    if not _is_valid_goal(goal):
        return None, _fallback_reply()

    requested_days = _extract_requested_days(goal)
    daily_hours = _extract_daily_hours(goal)

    raw = chat_completion(PLAN_SYSTEM, plan_user_prompt(goal, requested_days, daily_hours))
    try:
        data = parse_json_response(raw)
    except JSONDecodeError:
        return None, raw or "I could not generate a plan, but I'm here to help."

    reply = data.get("reply") or data.get("response") or "Your plan is ready!"
    challenges = data.get("challenges")
    if not isinstance(challenges, list):
        return None, reply

    duration = data.get("duration") if isinstance(data.get("duration"), int) else requested_days
    duration = max(1, min(duration, 90))
    challenges = challenges[:duration]

    language = data.get("language", "python")
    if not isinstance(language, str) or not language.strip():
        language = "python"
    language = language.strip().lower()

    plan = Plan(user_id=user_id, goal=goal, duration=duration, language=language)
    db.add(plan)
    await db.flush()

    valid_count = 0
    for index, c in enumerate(challenges, start=1):
        title = c.get("title")
        description = c.get("description")
        if not title or not description:
            continue
        challenge = Challenge(
            plan_id=plan.id,
            day_number=index,
            title=title,
            description=description,
            difficulty=c.get("difficulty", "medium"),
            topic=c.get("topic"),
            hints=c.get("hints", []),
        )
        db.add(challenge)
        valid_count += 1

    if valid_count == 0:
        await db.rollback()
        return None, reply

    await db.commit()
    await db.refresh(plan)
    return plan, reply
