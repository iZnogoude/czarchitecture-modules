#!/usr/bin/env bash
# Prépare le banc local de la production : fichiers .env (secrets générés ici, jamais
# commités) pour le back-office et le site. Ne touche pas à un .env existant.
#   deploiement/local/preparer.sh <chemin du dépôt du site>
set -euo pipefail
cd "$(dirname "$0")"
site="${1:?usage: $0 <chemin du dépôt du site>}"

hex() { openssl rand -hex 32; }

if [ ! -e .env ]; then
  (umask 077 && cat > .env <<EOF
VERSION_BO=local
RESEAU_PROXY=cz-proxy-local
APP_KEY=base64:$(openssl rand -base64 32)
APP_NAME="Back-office (banc local)"
APP_URL=http://localhost:8095
SESSION_SECURE_COOKIE=false
CORS_ALLOWED_ORIGINS=http://localhost:8096
SITE_PUBLIC_URL=http://localhost:8096
SITE_PUBLIC_COMPANY_ID=1
POSTGRES_SUPERUSER_PASSWORD=$(hex)
APP_DB_NAME=czarchitecture
APP_DB_USER=czarchitecture
APP_DB_PASSWORD=$(hex)
MAIL_HOST=mail
MAIL_PORT=1025
MAIL_FROM_ADDRESS=backoffice@example.test
MAIL_FROM_NAME="Back-office (banc local)"
N8N_ENCRYPTION_KEY=$(hex)
N8N_WEBHOOK_SECRET=$(hex)
N8N_PORT_TUNNEL=8097
MAILPIT_PORT_TUNNEL=8098
NOTIFICATIONS_EXPEDITEUR=site@example.test
NOTIFICATIONS_AGENCE_EMAIL=agence@example.test
RDV_RAPPEL_HEURES=
EOF
  )
  echo "créé : $(pwd)/.env"
fi

if [ ! -e "$site/deploiement/.env" ]; then
  (umask 077 && cat > "$site/deploiement/.env" <<EOF
VERSION_SITE=local
RESEAU_PROXY=cz-proxy-local
PUBLIC_API_URL=http://localhost:8095
MODE_SITE=recette
EOF
  )
  echo "créé : $site/deploiement/.env"
fi
