from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.connection import get_db
from app.models.db_models import User
from app.schemas.pydantic_schemas import ProgressOut
from app.services.auth_service import get_current_user
from app.services.progress_service import compute_progress

router = APIRouter(tags=["progress"])


@router.get("/progress/{user_id}", response_model=ProgressOut)
async def get_progress(
    user_id: UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    if user_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not your data")
    return await compute_progress(user_id, db)
