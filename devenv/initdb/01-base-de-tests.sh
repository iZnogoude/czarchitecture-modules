#!/bin/sh
# Base séparée pour les tests Pest : ils vident la base qu'ils utilisent.
set -eu
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" \
  -c "CREATE DATABASE \"$TEST_DB\" OWNER \"$POSTGRES_USER\";"
