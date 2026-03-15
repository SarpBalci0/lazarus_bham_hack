from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import auth, challenges, progress, chat, submissions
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
