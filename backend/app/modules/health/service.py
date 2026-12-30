"""Business logic for assembling the backend health snapshot."""

from datetime import datetime, timezone

from app.core.config import Settings
from app.modules.health.schemas import HealthResponse


def get_health_status(settings: Settings) -> HealthResponse:
    """Return current service health metadata.

    Keeping this logic in a service layer separates HTTP routing from domain
    checks so a real database ping can be added later without reshaping routes.
    """
    return HealthResponse(
        status="ok",
        service=settings.app_name,
        version=settings.app_version,
        environment=settings.environment,
        timestamp=datetime.now(timezone.utc).isoformat(),
        database="not_configured",
    )
