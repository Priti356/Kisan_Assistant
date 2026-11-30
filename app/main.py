from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from .core.config import settings
from .core.database import Base, engine, SessionLocal
from .seed_data import seed_database
from .api.v1.api_router import api_router
from .api.endpoints import router as core_api_router

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: create tables and seed initial data
    Base.metadata.create_all(bind=engine)
    # Check if conversation_id column exists in consultations table
    try:
        with engine.connect() as conn:
            from sqlalchemy import text
            res = conn.execute(text("PRAGMA table_info(consultations)")).fetchall()
            col_names = [r[1] for r in res]
            if "conversation_id" not in col_names:
                conn.execute(text("ALTER TABLE consultations ADD COLUMN conversation_id VARCHAR(64)"))
                conn.commit()
    except Exception as e:
        pass

    db = SessionLocal()
    try:
        seed_database(db)
    finally:
        db.close()
    yield
    # Shutdown logic (if any)

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Multilingual AI-Powered Voice & Advisory Platform for Indian Agriculture",
    lifespan=lifespan
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS if settings.CORS_ORIGINS else ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Core API Router (/api/chat, /api/crop/analyze, /api/history, /api/health)
app.include_router(core_api_router, prefix="/api", tags=["Kisan AI Core Endpoints"])
app.include_router(core_api_router, prefix=settings.API_V1_STR, tags=["Kisan AI Core Endpoints (v1)"])

# Include API v1 Router (/api/v1/...)
app.include_router(api_router, prefix=settings.API_V1_STR)

@app.get("/", tags=["Root"])
def root():
    return {
        "app": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "status": "online",
        "docs_url": "/docs",
        "api_v1": settings.API_V1_STR
    }
