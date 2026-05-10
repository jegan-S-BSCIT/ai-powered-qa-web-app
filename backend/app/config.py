import os
from functools import lru_cache
from pathlib import Path
from typing import List
from dataclasses import dataclass, field
from dotenv import find_dotenv, load_dotenv

load_dotenv(Path(__file__).resolve().parents[1] / ".env", override=False)
load_dotenv(find_dotenv(), override=False)

@dataclass
class Settings:
    api_title: str = "AI-Powered Document & Multimedia Q&A Platform API"
    api_version: str = "1.0.0"
    api_description: str = "Production-ready AI Q&A platform"
    debug: bool = field(default_factory=lambda: os.getenv("DEBUG", "true").lower() == "true")
    environment: str = field(default_factory=lambda: os.getenv("ENVIRONMENT", "development"))
    api_host: str = field(default_factory=lambda: os.getenv("API_HOST", "0.0.0.0"))
    api_port: int = field(default_factory=lambda: int(os.getenv("API_PORT", "8000")))
    mongodb_url: str = field(default_factory=lambda: os.getenv("MONGODB_URL", "mongodb://127.0.0.1:27017"))
    database_name: str = field(default_factory=lambda: os.getenv("DATABASE_NAME", "ai_qa_platform"))
    secret_key: str = field(default_factory=lambda: os.getenv("SECRET_KEY", "change-me"))
    algorithm: str = field(default_factory=lambda: os.getenv("ALGORITHM", "HS256"))
    access_token_expire_minutes: int = field(default_factory=lambda: int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "30")))
    refresh_token_expire_days: int = field(default_factory=lambda: int(os.getenv("REFRESH_TOKEN_EXPIRE_DAYS", "7")))
    groq_api_key: str = field(default_factory=lambda: os.getenv("GROQ_API_KEY", ""))
    openai_api_key: str = field(default_factory=lambda: os.getenv("OPENAI_API_KEY", ""))
    cloudinary_cloud_name: str = field(default_factory=lambda: os.getenv("CLOUDINARY_CLOUD_NAME", ""))
    cloudinary_api_key: str = field(default_factory=lambda: os.getenv("CLOUDINARY_API_KEY", ""))
    cloudinary_api_secret: str = field(default_factory=lambda: os.getenv("CLOUDINARY_API_SECRET", ""))
    max_file_size: int = field(default_factory=lambda: int(os.getenv("MAX_FILE_SIZE", "524288000")))
    allowed_extensions: List[str] = field(default_factory=lambda: os.getenv("ALLOWED_UPLOAD_EXTENSIONS", "pdf,mp3,wav,mp4,mov,webm,m4a").split(","))
    upload_dir: str = field(default_factory=lambda: os.getenv("UPLOAD_DIR", "./uploads"))
    vector_db_path: str = field(default_factory=lambda: os.getenv("VECTOR_DB_PATH", "./vectors"))
    chunk_size: int = field(default_factory=lambda: int(os.getenv("CHUNK_SIZE", "1000")))
    chunk_overlap: int = field(default_factory=lambda: int(os.getenv("CHUNK_OVERLAP", "200")))
    cors_origins: List[str] = field(default_factory=lambda: os.getenv("CORS_ORIGINS", "http://localhost:3000,http://localhost:5173").split(","))

@lru_cache()
def get_settings() -> Settings:
    return Settings()

settings = get_settings()