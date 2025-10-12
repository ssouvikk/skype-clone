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
