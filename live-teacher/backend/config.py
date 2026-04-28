import os
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    GROK_API_KEY: str = "YOUR_GROK_API_KEY_HERE"
    DATABASE_URL: str = "sqlite+aiosqlite:///./lessons.db"
    MAX_EXECUTION_TIME: int = 5
    MAX_MEMORY_MB: int = 64
    CORS_ORIGINS: str = "http://localhost:5173"
    PORT: int = 8000

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

settings = Settings()
