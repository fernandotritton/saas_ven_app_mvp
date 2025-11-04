# SaaS-IA Comercio Venezolano — MVP Skeleton

Este repositorio contiene un esqueleto inicial para el MVP:
- Backend: Node.js + Express (JavaScript) con endpoints básicos.
- ML service: Python + FastAPI placeholder para inferencia.
- Frontend: React (Vite) minimal PWA-ready.
- Dockerfiles y docker-compose para ejecutar localmente.
- Scripts y ejemplos de uso.

## Estructura
- backend/           -> API principal (Express)
- ml_service/        -> FastAPI placeholder (recognize endpoint)
- frontend/          -> React + Vite app (minimal)
- docker-compose.yml -> Orquesta servicios
- README.md

## Requisitos
- Docker & Docker Compose (recomendado para testing rápido)
- Alternativamente:
  - Node.js 18+
  - Python 3.10+
  - npm/yarn

## Quickstart con Docker Compose
```bash
# desde la raíz del proyecto
docker compose up --build
# Backend disponible en http://localhost:8000
# ML service disponible en http://localhost:8500
# Frontend disponible en http://localhost:3000 (Vite)
```

## Desarrollo local (sin Docker)
### Backend
```
cd backend
npm install
npm run dev
```

### ML Service
```
cd ml_service
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8500
```

### Frontend
```
cd frontend
npm install
npm run dev
```

## Notas
Este es un punto de partida. Ajustar dependencias, autenticación, DB y configuración según el diseño técnico del MVP.
