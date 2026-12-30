"""Aggregate all v1 module routers under a single APIRouter."""

from fastapi import APIRouter

from app.modules.health.router import router as health_router

api_v1_router = APIRouter()
api_v1_router.include_router(health_router)
# Future modular monolith routers mount here, for example:
# api_v1_router.include_router(products_router)
# api_v1_router.include_router(cart_router)
# api_v1_router.include_router(orders_router)
