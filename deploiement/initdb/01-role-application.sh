#!/bin/sh
# Premier démarrage de PostgreSQL : l'application se connecte avec un rôle ordinaire,
# propriétaire de sa base, jamais avec le superutilisateur. btree_gist (contrainte
# d'exclusion des créneaux) est une extension « de confiance » : le propriétaire de la
# base la crée lui-même pendant la migration du module RendezVous.
set -eu
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname postgres \
  -v role="$APP_DB_USER" -v mdp="$APP_DB_PASSWORD" -v base="$APP_DB_NAME" <<'SQL'
CREATE ROLE :"role" LOGIN PASSWORD :'mdp';
CREATE DATABASE :"base" OWNER :"role";
REVOKE ALL ON DATABASE :"base" FROM PUBLIC;
SQL
