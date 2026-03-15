from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.connection import get_db
from app.models.db_models import User
from app.services.auth_service import get_current_user
from app.services.plan_service import generate_and_save_plan

router = APIRouter(tags=["chat"])


class ChatRequest(BaseModel):
    message: str
    user_id: UUID


class ChatResponse(BaseModel):
    reply: str
    plan_id: str | None = None


@router.post("/chat", response_model=ChatResponse)
async def chat(
    body: ChatRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    if body.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="user_id mismatch")

    plan, reply = await generate_and_save_plan(current_user.id, body.message, db)
    return ChatResponse(reply=reply, plan_id=str(plan.id) if plan else None)
