# Dev Onboarding

## Prereqs

- Node 20+, PNPM 9+
- Docker & Docker Compose

## Steps

1. Install deps:

```bash
pnpm install
```

2. Start infra (Mongo/Redis/MinIO/coturn):

```bash
make dev:up
```

3. Run apps locally:

```bash
pnpm --filter @apps/backend dev
pnpm --filter @apps/web dev
```

4. Verify:

- Open `http://localhost:4000/healthz` and `http://localhost:4000/docs`
- Open `http://localhost:5173`

## Useful

- MinIO console: `http://localhost:9001` (minioadmin/minioadmin)
- TURN (dev only) uses shared secret `devsecret` (see `deploy/turn/turnserver.conf`)
