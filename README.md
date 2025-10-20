# Project README

> **সংক্ষিপ্ত পরিচিতি (Short intro)**
>
> এটা একটি monorepo-ভিত্তিক MERN (or full-stack) প্রজেক্ট, যেখানে `apps/backend` এবং `apps/web` অ্যাপ আছে। এই README-এ লোকাল development-এর জন্য Docker dev-mode সেটআপ, hot-reload কনফিগারেশন, দ্রুত spin-up স্টেপ এবং troubleshooting দেওয়া আছে।

---

## প্রত্যাশিত ফাইল ও জায়গা

- `apps/backend/` — backend source (Nest / Express / Node)
- `apps/web/` — frontend source (Vite / React)
- `packages/` — প্রতিটি শেয়ার করা প্যাকেজ (monorepo)
- `docker-compose.dev.yml` — infra (mongo/redis/minio/...) ও সার্ভিস ডেফাইন
- `docker-compose.override.yml` — development overrides (dev images, volumes, env)
- `apps/backend/Dockerfile.dev` — backend development Dockerfile
- `apps/web/Dockerfile.dev` — web development Dockerfile
- `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `package.json` — monorepo manifests

> যদি উপরে থাকা ডেভ Dockerfile/compose override ফাইলগুলো না থাকে, প্রথমে সেগুলো যুক্ত করুন (repo-তে `./apps/backend/Dockerfile.dev`, `./apps/web/Dockerfile.dev`, এবং `docker-compose.override.yml`)।

---

## পূর্বাপর: প্রয়োজনীয়তা (Prerequisites)

- Ubuntu 22.04
- Docker (Engine) এবং Docker Compose v2
- pnpm (optional, local dev)
- Git

---

## Quick start — development (fast spin + hot-reload)

নিচের ধাপগুলো প্রথমবারে সম্পন্ন করুন:

1. (প্রয়োজনে) inotify watchers বাড়ান (বড় mono-repo হলে দরকার হতে পারে):

```bash
sudo sysctl fs.inotify.max_user_watches=524288
echo "fs.inotify.max_user_watches=524288" | sudo tee -a /etc/sysctl.conf
sudo sysctl -p
```

2. Dev Dockerfiles ও override.yml তৈরি/ওভাররাইট করুন যদি প্রয়োজন হয়।

3. প্রথমবার image build করুন (এবার `pnpm install` image-এ হবে, ফলে পরেরবার দ্রুত spin-up হবে):

```bash
# build dev images
docker compose -f docker-compose.dev.yml -f docker-compose.override.yml build

# start services in detached mode
docker compose -f docker-compose.dev.yml -f docker-compose.override.yml up -d
```

4. লগ দেখুন / dev ট্রাবলশুটিং:

```bash
docker compose -f docker-compose.dev.yml -f docker-compose.override.yml logs -f backend
docker compose -f docker-compose.dev.yml -f docker-compose.override.yml logs -f web
```

5. বন্ধ/রিসেট:

```bash
# stop and remove containers (keeps volumes by default)
docker compose -f docker-compose.dev.yml -f docker-compose.override.yml down

# remove volumes if you want a fresh node_modules start
docker compose -f docker-compose.dev.yml -f docker-compose.override.yml down -v
```

---

## Volume strategy (Ubuntu-friendly)

- **Goal:** ফাস্ট spin-up + hot-reload + host-node_modules conflict এড়ানো।
- কনসেপ্ট: image build-এ deps ইনস্টল হবে, কিন্তু source files host থেকে bind-mount করা হবে যাতে code changes সরাসরি container-এ প্রতিফলিত হয়।

### Recommended mounts (example in `docker-compose.override.yml`)

```yaml
services:
    backend:
        volumes:
            - ./apps/backend:/repo/apps/backend
            - ./packages:/repo/packages:cached
            - ./package.json:/repo/package.json:ro
            - ./pnpm-lock.yaml:/repo/pnpm-lock.yaml:ro
            - backend_node_modules:/repo/node_modules

    web:
        volumes:
            - ./apps/web:/repo/apps/web
            - ./packages:/repo/packages:cached
            - ./package.json:/repo/package.json:ro
            - ./pnpm-lock.yaml:/repo/pnpm-lock.yaml:ro
            - web_node_modules:/repo/node_modules

volumes:
    backend_node_modules:
    web_node_modules:
```

**ব্যাখ্যা:**

- `./apps/*` mount করলে আপনি host-এর কোড এডিট করলে container-এর running dev server তা দেখবে (hot-reload)।
- `node_modules` আলাদা named volume-এ রাখা হয়েছে যাতে host-এর node_modules container-এর ভিতরের ইনস্টল করা ডিপস ওভাররাইট না করে।

---

## Hot-reload verification

- Backend: edit `apps/backend/src/...` (যেমন `health.controller.ts`) → container logs-এ Nest/Vite rebuild messages দেখুন → `curl http://localhost:4000/healthz` করে পরিবর্তন ভেরিফাই করুন।
- Web: edit `apps/web/src/...` → browser-এ Vite HMR auto-update হবে ([http://localhost:5173)।](http://localhost:5173%29।)

---

## Common issues & fixes

- **File changes not detected**
    - Ubuntu-এ সাধারণত bind mounts ভালভাবে কাজ করে; যদি changes detect না হয়, `CHOKIDAR_USEPOLLING=true` সেট করে দেখুন (env in compose). Polling CPU বাড়বে।

- **Added dependency not available in container**
    - যদি আপনি `package.json` পরিবর্তন করেন (নতুন dependency), তখন image-টিকে পুনরায় build করতে হবে যাতে `node_modules` আপডেট হয়:

```bash
docker compose -f docker-compose.dev.yml -f docker-compose.override.yml build --no-cache backend
docker compose -f docker-compose.dev.yml -f docker-compose.override.yml up -d
```

- **Permission issues**
    - named volumes বা container এর ভেতরে created files permission issue হলে `docker compose down -v` করে volume remove করে পুনরায় up করুন।

---

## Developer tips

- Keep `Dockerfile.dev` small and focused: install deps at build-time, run dev command at container start.
- Onboarding: add an `entrypoint.dev.sh` that runs `pnpm install` if `/repo/node_modules` empty — convenient for new devs.
- For performance-sensitive workflows, mount only the specific app folder(s) instead of whole repo.

---

## Files you may want to check/edit

- `apps/backend/Dockerfile.dev` — dev Dockerfile for backend
- `apps/web/Dockerfile.dev` — dev Dockerfile for frontend
- `docker-compose.override.yml` — dev compose overrides (volumes, env, named volumes)
- `.dockerignore` — keep image builds clean
- `package.json` scripts — make sure `dev` scripts exist for both backend & web, e.g.:

```json
// apps/backend/package.json (example)
{
	"scripts": {
		"dev": "nest start --watch",
		"start": "node dist/main.js"
	}
}
```

```json
// apps/web/package.json (example)
{
	"scripts": {
		"dev": "vite",
		"build": "vite build",
		"start": "vite preview"
	}
}
```

---

## Contributing

- Fork → feature branch → PR with clear description.
- Run `docker compose -f docker-compose.dev.yml -f docker-compose.override.yml up --build` and ensure hot-reload works locally before opening PR.

---

## License

Include your project license here (e.g., MIT) or add a `LICENSE` file.

---
