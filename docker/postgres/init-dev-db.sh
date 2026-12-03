#!/bin/sh
# Separate database for `pnpm dev` (schema push), so it never collides with the
# migrated database used by the Docker app. Runs only on first initialisation.
set -e
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" \
  -c "CREATE DATABASE \"${POSTGRES_DB}_dev\" OWNER \"$POSTGRES_USER\";"
