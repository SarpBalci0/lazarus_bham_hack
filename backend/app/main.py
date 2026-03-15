from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from app.routers import auth, challenges, progress, chat, submissions
from app.schemas.pydantic_schemas import UserOut
from app.services.auth_service import get_current_user
from app.models.db_models import User
import app.models.db_models  # ensure models are registered before create_all
from app.database.connection import engine, Base

app = FastAPI(title="Coding Improvement Platform", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(challenges.router)
app.include_router(progress.router)
app.include_router(chat.router)
app.include_router(submissions.router)

@app.on_event("startup")
async def on_startup():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
        try:
            await conn.execute(
                __import__("sqlalchemy").text(
                    "ALTER TABLE plans ADD COLUMN language VARCHAR DEFAULT 'python'"
                )
            )
        except Exception:
            pass

@app.get("/health")
async def health():
    return {"status": "ok"}

@app.get("/auth/me", response_model=UserOut, tags=["auth"])
async def me(current_user: User = Depends(get_current_user)):
    return current_user