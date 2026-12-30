"""HTTP routes for the health module."""

import logging

from fastapi import APIRouter, Depends, status

from app.core.config import Settings, get_settings
from app.modules.health.schemas import HealthResponse
from app.modules.health.service import get_health_status

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/health", tags=["Health"])


@router.get(
    "",
    response_model=HealthResponse,
    status_code=status.HTTP_200_OK,
    summary="Check API health",
    description="Returns the operational status and runtime metadata of the ScaleCart API.",
)
def read_health(settings: Settings = Depends(get_settings)) -> HealthResponse:
    """Handle GET /api/v1/health."""
    logger.debug("Health check requested")
    return get_health_status(settings)
