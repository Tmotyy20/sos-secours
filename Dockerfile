# syntax=docker/dockerfile:1

FROM node:24.23.0-alpine AS base
RUN apk add --no-cache libc6-compat && corepack enable
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# --- Dependencies ---
FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
RUN pnpm install --frozen-lockfile

# --- Build (also used as the "tools" image for seed / migrations) ---
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Placeholders for build time only; real values are injected at runtime and never baked in.
RUN PAYLOAD_SECRET=build-placeholder \
    DATABASE_URL=postgres://build:build@127.0.0.1:5432/build \
    pnpm run build

# --- Runtime ---
FROM base AS runner
ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME=0.0.0.0

RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs \
 && mkdir -p .next media && chown nextjs:nodejs .next media

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000

HEALTHCHECK --interval=15s --timeout=5s --start-period=40s --retries=5 \
  CMD wget -qO- http://127.0.0.1:3000/healthz || exit 1

CMD ["node", "server.js"]
