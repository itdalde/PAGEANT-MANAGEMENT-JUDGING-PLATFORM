# Production multi-stage Dockerfile for Next.js app

# Builder
FROM node:18-bullseye-slim AS builder
WORKDIR /app

# Install dependencies needed for building
RUN apt-get update && apt-get install -y ca-certificates curl build-essential python3 git --no-install-recommends && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json* ./
RUN npm ci --production=false

COPY . .

# Generate prisma client and build the app
RUN npm run prisma:generate
RUN npm run build

# Runner
FROM node:18-bullseye-slim AS runner
WORKDIR /app

# Install runtime dependencies (including pg_isready)
RUN apt-get update && apt-get install -y postgresql-client ca-certificates --no-install-recommends && rm -rf /var/lib/apt/lists/*

ENV NODE_ENV=production

COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/scripts ./scripts
COPY --from=builder /app/lib ./lib
COPY --from=builder /app/app ./app
COPY --from=builder /app/components ./components
COPY --from=builder /app/hooks ./hooks
COPY --from=builder /app/.env.example .env.example

# Entrypoint script will run migrations and start the app
COPY scripts/docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 CMD curl -f http://localhost:3000/_next/ || exit 1

CMD ["/usr/local/bin/docker-entrypoint.sh"]
