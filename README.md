# Skype Clone — Monorepo (Turborepo)

## Apps

- `apps/backend` — NestJS (Fastify) + Swagger
- `apps/web` — Vite + React + TypeScript + MUI + Tailwind

## Packages

- `packages/types` — shared TypeScript types

## Dev

```bash
pnpm i
pnpm dev               # runs web + backend (see package scripts)
docker compose -f docker-compose.dev.yml up -d   # infra: mongo, redis, minio, coturn

```

### URLs

- API: `http://localhost:4000` (Swagger: `http://localhost:4000/docs`)
- Web (Vite): `http://localhost:5173`
- MinIO Console: `http://localhost:9001` (user/pass: `minioadmin/minioadmin`)

### Health & Metrics

- `GET /healthz` → `{ status: "ok", ts: "..." }`
- `GET /metrics` → Prometheus metrics
