"""Environment-driven application configuration."""

from dataclasses import dataclass
from functools import lru_cache
import os
from pathlib import Path

from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parents[2]
load_dotenv(BASE_DIR / ".env")


def _parse_origins(raw_value: str) -> list[str]:
    """Parse comma-separated CORS origins, dropping blanks and trailing slashes."""
    return [origin.strip().rstrip("/") for origin in raw_value.split(",") if origin.strip()]


@dataclass(frozen=True)
class Settings:
    """Immutable runtime settings loaded from environment variables."""

    app_name: str
    app_version: str
    environment: str
    log_level: str
    cors_origins: list[str]
    api_v1_prefix: str = "/api/v1"


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    """Return cached settings so environment parsing runs once per process."""
    raw_origins = os.getenv(
        "CORS_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173",
    )
    return Settings(
        app_name=os.getenv("APP_NAME", "ScaleCart API"),
        app_version=os.getenv("APP_VERSION", "0.1.0"),
        environment=os.getenv("ENVIRONMENT", "development"),
        log_level=os.getenv("LOG_LEVEL", "INFO").upper(),
        cors_origins=_parse_origins(raw_origins),
    )
