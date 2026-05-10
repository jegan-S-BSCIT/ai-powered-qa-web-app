from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .config import settings
from .database import close_database, get_database
from .routes.auth import router as auth_router
from .routes.chat import router as chat_router
from .routes.summaries import router as summaries_router
from .routes.timestamps import router as timestamps_router
from .routes.transcripts import router as transcripts_router
from .routes.uploads import router as uploads_router

app = FastAPI(
    title=settings.api_title,
    version=settings.api_version,
    description=settings.api_description,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup() -> None:
    get_database()

@app.on_event("shutdown")
def shutdown() -> None:
    close_database()

@app.get("/")
def health() -> dict:
    return {"status": "ok", "service": settings.api_title}

app.include_router(auth_router)
app.include_router(uploads_router)
app.include_router(chat_router)
app.include_router(summaries_router)
app.include_router(transcripts_router)
app.include_router(timestamps_router)