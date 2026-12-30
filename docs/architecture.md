# ScaleCart — Initial Architecture

## Overview

ScaleCart is built as a **modular monolith**: a single deployable backend API organized internally by business domain, paired with an independent React single-page application (SPA).

```text
+--------------------------------------+          HTTP / JSON (REST)          +--------------------------------------+
|  Frontend SPA                        | -----------------------------------> |  Backend API                         |
|  React + Vite + Tailwind CSS         | <----------------------------------- |  Python + FastAPI (Uvicorn ASGI)     |
|  Origin: http://localhost:5173       |     CORS allowlisted response        |  Origin: http://127.0.0.1:8000       |
+--------------------------------------+                                      +--------------------------------------+
                                                                                              |
                                                                                              v  (Planned stage)
                                                                                     PostgreSQL (Supabase)
```

## Why a Modular Monolith?

| Decision | Chosen Approach | Alternative | Trade-off |
| --- | --- | --- | --- |
| Backend topology | Modular monolith (`app/modules/<domain>`) | Microservices | Faster development, single deployment, zero inter-service network latency; requires discipline to keep module boundaries clean. |
| Frontend/Backend | Separate `frontend/` and `backend/` apps | Server-rendered templates (Jinja) | Clear API contract, independent dev servers, reusable REST API for future mobile clients; requires explicit CORS configuration. |
| Local runtime | Native Python `.venv` + Node/Vite | Docker Compose | Exposes ports, processes, and networking directly without container overhead; slight "works on my machine" risk mitigated by pinned ranges and `.env.example`. |
| API client | Native Fetch API wrapper | Axios | Zero extra dependency, built into browsers, supports `AbortController`; requires writing small wrappers for timeouts and HTTP error checks. |

## Backend Structure (`backend/app/`)

```text
backend/app/
├── main.py              # App factory, CORS middleware, request logging, global 500 handler
├── core/
│   ├── config.py        # Immutable env-driven Settings loaded once via lru_cache
│   └── logging.py       # Readable stdout log formatter
├── api/
│   └── v1/
│       └── router.py    # Aggregates versioned domain routers under /api/v1
└── modules/
    └── health/          # Reference module pattern for future domains
        ├── router.py    # HTTP layer (status codes, route params, DI)
        ├── service.py   # Business logic (database ping will plug in here later)
        └── schemas.py   # Pydantic response contract
```

Future business modules (`products`, `cart`, `orders`, `auth`) follow the exact same `modules/<domain>/` layout and register onto `api_v1_router`.

## Frontend Structure (`frontend/src/`)

```text
frontend/src/
├── main.jsx                       # React 19 entry point (StrictMode enabled)
├── index.css                      # Tailwind CSS v4 import
├── App.jsx                        # Layout shell composing the health check view
├── config/
│   └── env.js                     # Reads and validates VITE_API_BASE_URL
├── services/
│   └── apiClient.js               # Fetch wrapper (timeout, AbortSignal, ApiError)
├── features/
│   └── health/
│       ├── healthApi.js           # Endpoint helper for GET /api/v1/health
│       └── useHealthCheck.js      # Manages loading / success / error state & retry
└── components/
    └── StatusCard.jsx             # Stateless UI component rendering connection state
```

## Request-Response Lifecycle (`GET /api/v1/health`)

1. React mounts `App` and invokes `useHealthCheck()`.
2. `useHealthCheck` sets `phase = "loading"`, creates an `AbortController`, and calls `fetchHealthStatus()`.
3. `apiClient.apiGet()` reads `VITE_API_BASE_URL` (via `config/env.js`), appends `/api/v1/health`, starts an 8-second timeout, and sends an HTTP `GET` request with `Accept: application/json`.
4. Because `http://localhost:5173` and `http://127.0.0.1:8000` have different **origins** (`scheme + host + port`), the browser enforces CORS:
   - It sends the `Origin: http://localhost:5173` request header.
   - FastAPI's `CORSMiddleware` checks the origin against `CORS_ORIGINS` and attaches `Access-Control-Allow-Origin: http://localhost:5173` to the response.
   - If the header is missing or mismatched, the browser blocks JavaScript from reading the response body.
5. Uvicorn receives the raw TCP/HTTP request, converts it to ASGI events, and passes it to FastAPI.
6. Request logging middleware records start time (`time.perf_counter()`).
7. FastAPI routes `GET /api/v1/health` to `read_health()`, injects cached `Settings`, and calls `get_health_status()`.
8. Pydantic validates the returned `HealthResponse`, FastAPI serializes it to JSON with `200 OK`, logs method/path/status/duration, and returns it to the browser.
9. `apiClient` parses JSON and returns `{ data, status, durationMs, url }`; React transitions to `phase = "success"` and renders `StatusCard`. On timeout, network/CORS block, non-2xx status, or missing env var, `apiClient` throws a typed `ApiError` and React transitions to `phase = "error"`.

## Security Baseline

- **No wildcard CORS (`*`):** Only explicitly configured local origins in `CORS_ORIGINS` are allowed, with `allow_methods=["GET", "OPTIONS"]` and `allow_credentials=False`.
- **No leaked stack traces:** Unhandled exceptions return a generic `{"detail": "Internal server error"}` with HTTP `500` while logging full tracebacks server-side.
- **No committed secrets:** `.env` files are gitignored; only `.env.example` templates are tracked.
- **Public-only frontend config:** Only `VITE_`-prefixed non-secret values are exposed to browser bundles.
