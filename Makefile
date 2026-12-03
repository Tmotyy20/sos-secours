# SOS SECOURS POC — common tasks. Secrets come from .env (never committed).
# make dev | seed | test | up | deploy | captures

SHELL := /bin/bash
PNPM := corepack pnpm
# VPS target for `make deploy` (e.g. VPS_HOST=deploy@203.0.113.10). Not set by default: no VPS yet.
VPS_HOST ?=
VPS_DIR ?= /opt/sos-secours
# Excluded paths are also protected from --delete, so the server's .env and media stay in place.
RSYNC_EXCLUDES := --exclude .git --exclude node_modules --exclude .next --exclude '.env' --exclude '.env.*' \
  --exclude media --exclude test-results --exclude playwright-report --exclude docs/captures --exclude '*.tsbuildinfo'

.PHONY: help install dev seed test test-e2e up seed-docker logs deploy deploy-seed captures

help: ## List the tasks
	@grep -E '^[a-z-]+:.*## ' $(MAKEFILE_LIST) | awk -F':.*## ' '{printf "  make %-12s %s\n", $$1, $$2}'

install: ## Install dependencies
	$(PNPM) install

dev: ## Start database + Mailpit in Docker, then the dev server on http://localhost:3200
	docker compose up -d db mailpit
	$(PNPM) dev

seed: ## Recreate all demo data in the local dev database
	docker compose up -d db
	$(PNPM) seed

test: ## Typecheck, lint, integration and end-to-end tests (reseeds the dev database)
	docker compose up -d db mailpit
	$(PNPM) typecheck
	$(PNPM) lint
	$(PNPM) test:int
	$(PNPM) test:e2e

up: ## Build and start the full stack behind Caddy (http://localhost:8080, password from .env)
	docker compose up -d --build

seed-docker: ## Recreate the demo data in the Docker stack's database
	docker compose run --rm --build seed

logs: ## Follow the app logs of the Docker stack
	docker compose logs -f app

deploy: ## Deploy to the VPS (needs VPS_HOST; .env must already exist on the server)
	@test -n "$(VPS_HOST)" || { echo "VPS_HOST is not set: no VPS is available yet (see docs/avancement.md)."; exit 1; }
	ssh $(VPS_HOST) 'test -f $(VPS_DIR)/.env' || { echo "Create $(VPS_DIR)/.env on the server first (see README)."; exit 1; }
	rsync -az --delete $(RSYNC_EXCLUDES) ./ $(VPS_HOST):$(VPS_DIR)/
	ssh $(VPS_HOST) 'cd $(VPS_DIR) && docker compose up -d --build --remove-orphans && docker image prune -f'

deploy-seed: ## Reset the demo data on the VPS
	@test -n "$(VPS_HOST)" || { echo "VPS_HOST is not set."; exit 1; }
	ssh $(VPS_HOST) 'cd $(VPS_DIR) && docker compose run --rm --build seed'

captures: ## Screenshots of every main page (mobile + desktop) into docs/captures (dev server running)
	$(PNPM) seed
	node --env-file=.env scripts/captures.mjs http://localhost:3200 docs/captures
