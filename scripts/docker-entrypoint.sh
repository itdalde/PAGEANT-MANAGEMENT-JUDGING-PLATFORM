#!/bin/sh
set -e

# Defaults
DB_HOST=${DB_HOST:-db}
DB_PORT=${DB_PORT:-5432}

echo "Waiting for Postgres at $DB_HOST:$DB_PORT..."
# Wait for postgres to be ready
until pg_isready -h "$DB_HOST" -p "$DB_PORT" >/dev/null 2>&1; do
  printf '.'
  sleep 1
done

echo "Postgres is ready"

# Run migrations
if [ "$NODE_ENV" = "production" ]; then
  echo "Running migrations (deploy)..."
  npx prisma migrate deploy
else
  echo "Running migrations (dev - may prompt)..."
  npx prisma migrate dev --name init || true
fi

# Generate Prisma client
npx prisma generate

# Optional seed
if [ "$SEED_DB" = "true" ]; then
  echo "Seeding DB..."
  node scripts/seed.ts
fi

# Start app
echo "Starting app..."
exec npm run start
