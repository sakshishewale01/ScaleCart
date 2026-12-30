# ScaleCart – A Scalable E-commerce Platform

A scalable e-commerce platform built using **React, FastAPI, and Python**, following a **Modular Monolith Architecture** designed for maintainability, extensibility, and future scalability.

## Problem Statement

Modern e-commerce applications become difficult to maintain when frontend components, API routing, business logic, and data management are tightly coupled.

ScaleCart aims to address this by establishing a clean, modular full-stack foundation where business domains such as product catalog, cart, authentication, orders, and payments can be developed independently within a unified backend application.

The project starts with a modular monolith and is designed to evolve as application complexity and traffic increase.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite 6, Tailwind CSS 4 |
| Backend | Python, FastAPI, Uvicorn |
| API Communication | REST API, HTTP, JSON |
| Validation | Pydantic |
| Database | PostgreSQL via Supabase (Planned) |
| Version Control | Git, GitHub |

## System Architecture

ScaleCart follows a **Modular Monolith Architecture** with independently runnable frontend and backend applications.

### Initial System Architecture

![ScaleCart Initial System Architecture](docs/assets/scalecart-architecture.jpg)

### Architecture Overview

- **Client Layer:** Provides the user-facing browser interface.
- **Frontend Layer:** React manages UI components and API communication. Vite handles development and bundling, while Tailwind CSS provides styling.
- **Backend Layer:** FastAPI handles CORS, API routing, health checks, and future business modules.
- **Data Layer:** PostgreSQL through Supabase is planned for persistent data storage.
- **Future Scalability:** Reverse proxy, load balancing, caching, and horizontal scaling are planned as the platform evolves.

**Diagram Legend:**
- Solid outlines – Implemented components.
- Dashed outlines – Planned or future components.

For detailed architectural decisions, module organization, and request-response flow, see [Architecture Documentation](docs/architecture.md).

## Repository Structure

```text
ScaleCart/
├── backend/
│   └── app/
│       ├── core/
│       ├── api/
│       │   └── v1/
│       └── modules/
├── frontend/
├── docs/
│   ├── assets/
│   │   └── scalecart-architecture.webp
│   ├── architecture.md
│   └── api.md
├── .gitignore
└── README.md
```

## Features Implemented

- Modular monolith backend using FastAPI.
- Environment-driven backend configuration.
- Structured console logging.
- Versioned health-check endpoint (`GET /api/v1/health`).
- Pydantic-based API response validation.
- Configurable CORS allowlist.
- Reusable frontend HTTP client using the native Fetch API.
- Request timeout handling and cancellation using `AbortController`.
- Normalized API error handling.
- React status dashboard with loading, success, and error states.
- Environment configuration templates for frontend and backend.
- Architecture and API documentation.

> **Development Status:** Authentication, product catalog, shopping cart, checkout, orders, payment processing, and PostgreSQL integration are not yet implemented.

## Local Setup Instructions

### Prerequisites

- Python 3.11+
- Node.js 20+
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/sakshishewale01/ScaleCart.git
cd ScaleCart
```

### 2. Start the Backend

Open PowerShell:

```powershell
cd backend

python -m venv .venv

.\.venv\Scripts\Activate.ps1

pip install -r requirements.txt

Copy-Item .env.example .env

uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Backend URL:

`http://127.0.0.1:8000`

Interactive API documentation:

`http://127.0.0.1:8000/docs`

### 3. Start the Frontend

Open a second PowerShell terminal:

```powershell
cd frontend

npm install

Copy-Item .env.example .env

npm run dev
```

Frontend URL:

`http://localhost:5173`

## Environment Variables

### Backend – `backend/.env`

| Variable | Default | Description |
|---|---|---|
| `APP_NAME` | `ScaleCart API` | Application name |
| `APP_VERSION` | `0.1.0` | API version |
| `ENVIRONMENT` | `development` | Runtime environment |
| `LOG_LEVEL` | `INFO` | Logging level |
| `CORS_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173` | Allowed frontend origins |

### Frontend – `frontend/.env`

| Variable | Example | Description |
|---|---|---|
| `VITE_API_BASE_URL` | `http://127.0.0.1:8000` | Backend API base URL |

## API Documentation

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/health` | Checks backend health and returns application metadata |

- [API Documentation](docs/api.md)
- [Interactive Swagger Documentation](http://127.0.0.1:8000/docs)

## Future Development

The following capabilities are planned as the platform evolves:

- [ ] User authentication and authorization.
- [ ] Product catalog and inventory management.
- [ ] Shopping cart and wishlist.
- [ ] Order management and checkout.
- [ ] Payment integration.
- [ ] PostgreSQL database integration using Supabase.
- [ ] Caching and performance optimization.
- [ ] Reverse proxy and load balancing.
- [ ] Horizontal scaling and deployment.
- [ ] Monitoring and observability.

## Design Philosophy

ScaleCart is being developed with the following engineering principles:

- **Modularity:** Organize functionality around independent business domains.
- **Separation of Concerns:** Keep frontend, API, business logic, and data responsibilities distinct.
- **Scalability:** Establish a foundation that can evolve with increasing traffic and complexity.
- **Maintainability:** Prefer clean structure and reusable components.
- **Incremental Development:** Implement and validate functionality before introducing additional complexity.

## Project Status

<sub>Currently in initial development – building the full-stack foundation and establishing the system architecture.</sub>

---

**ScaleCart** – Building a scalable e-commerce platform, one engineering decision at a time.