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
MAIL_HOST=cz-mail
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

# Authelia (hôte https://gestion.czarchitecture.localhost du faux NPM) : variables,
# certificat autosigné, dossier privé, et un compte de test dont le mot de passe reste
# dans authelia-test.txt (valeurs du banc seulement).
if ! grep -q '^AUTHELIA_DOMAINE=' .env; then
  cat >> .env <<EOF
AUTHELIA_DOMAINE=gestion.czarchitecture.localhost
AUTHELIA_PRIVE=./local/authelia-prive
AUTHELIA_SMTP_ADRESSE=smtp://cz-mail:1025
AUTHELIA_SMTP_EXPEDITEUR=Authelia <authelia@example.test>
AUTHELIA_SMTP_SANS_TLS=true
EOF
  echo "variables Authelia ajoutées à $(pwd)/.env"
fi
# Logo d'Authelia : dossier créé par ../authelia/preparer.sh (vide : logo d'origine).
if ! grep -q '^AUTHELIA_LOGO_DOSSIER=' .env; then
  echo 'AUTHELIA_LOGO_DOSSIER=/secrets/assets' >> .env
fi
# Certificats autosignés des hôtes gestion (Authelia) et portail (portail client).
for hote in gestion portail; do
  if [ ! -e "certs/$hote.crt" ]; then
    mkdir -p certs
    openssl req -x509 -newkey rsa:2048 -nodes -days 365 -subj "/CN=$hote.czarchitecture.localhost" \
      -addext "subjectAltName=DNS:$hote.czarchitecture.localhost" \
      -keyout "certs/$hote.key" -out "certs/$hote.crt" 2>/dev/null
    chmod 644 "certs/$hote.key"   # lue par nginx dans le conteneur ; certificat du banc
    echo "certificat créé : $(pwd)/certs/$hote.crt"
  fi
done
# Portail client sur son propre hôte (sans Authelia).
if ! grep -q '^CUSTOMER_PORTAL_URL=' .env; then
  echo 'CUSTOMER_PORTAL_URL=https://portail.czarchitecture.localhost' >> .env
  echo "CUSTOMER_PORTAL_URL ajoutée à $(pwd)/.env"
fi
# Le dossier appartient ensuite au compte 8000 : son contenu n'est plus lisible ici.
if [ ! -d authelia-prive ]; then
  ../authelia/preparer.sh authelia-prive
  (umask 077 && openssl rand -hex 12 > authelia-test.txt)
  ../authelia/ajouter-compte.sh authelia-prive agence-test agence-test@example.test "Agence (banc)" < authelia-test.txt
  # Comme sur le serveur : le dossier appartient au compte d'Authelia (8000).
  docker run --rm --entrypoint chown -v "$(pwd)/authelia-prive:/d" \
    authelia/authelia:4.39.28 -R 8000:8000 /d
  echo "compte de test agence-test, mot de passe dans $(pwd)/authelia-test.txt"
fi

# Connexion unique. Banc plus ancien : relancer d'abord ../authelia/preparer.sh en root
# sur authelia-prive, pour créer les nouveaux secrets.
if ! grep -q '^OIDC_CLIENT_SECRET=' .env; then
  secret=$(docker run --rm --entrypoint cat -v "$(pwd)/authelia-prive:/d:ro" authelia/authelia:4.39.28 /d/oidc_client)
  cat >> .env <<EOF
OIDC_CLIENT_SECRET=$secret
OIDC_AUTHORIZE_URL=https://gestion.czarchitecture.localhost/authelia/api/oidc/authorization
OIDC_TOKEN_URL=http://czarchitecture-proxy-local-proxy-1:8094/authelia/api/oidc/token
OIDC_USERINFO_URL=http://czarchitecture-proxy-local-proxy-1:8094/authelia/api/oidc/userinfo
EOF
  unset secret
  echo "variables de connexion unique ajoutées à $(pwd)/.env"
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
