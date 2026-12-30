"""Response schemas for the health module."""

from pydantic import BaseModel, Field


class HealthResponse(BaseModel):
    """Contract returned by GET /api/v1/health."""

    status: str = Field(..., examples=["ok"])
    service: str = Field(..., examples=["ScaleCart API"])
    version: str = Field(..., examples=["0.1.0"])
    environment: str = Field(..., examples=["development"])
    timestamp: str = Field(..., examples=["2026-12-30T13:30:00+00:00"])
    database: str = Field(
        ...,
        examples=["not_configured"],
        description="Placeholder status until PostgreSQL (Supabase) is integrated.",
    )
