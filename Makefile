SHELL := /bin/bash

.PHONY: dev:up dev:down

dev:up:
	docker compose -f docker-compose.dev.yml up -d

dev:down:
	docker compose -f docker-compose.dev.yml down -v