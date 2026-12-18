#!/usr/bin/env bash
# Vérifie que les limites d'essais du portail client valent aussi pour les variantes d'une
# même adresse (barre finale, barres doublées), que l'application traite comme l'adresse
# normale. Autonome : un nginx jetable avec les fichiers de ../npm, sans banc ni port publié.
#   deploiement/local/verifier-limites.sh
set -euo pipefail
cd "$(dirname "$0")/.."

conteneur="cz-verif-limites-$$"
conf=$(mktemp)
trap 'docker rm -f "$conteneur" >/dev/null 2>&1; rm -f "$conf"' EXIT
{
  cat npm/portail-http.conf
  echo 'server { listen 8080; location / { return 200; } }'
  echo 'server { listen 80;'
  sed 's#include conf.d/include/proxy.conf;#proxy_pass http://127.0.0.1:8080;#' npm/portail-avance.conf
  echo '}'
} > "$conf"
chmod 644 "$conf"
docker run -d --name "$conteneur" -v "$conf:/etc/nginx/conf.d/default.conf:ro" nginx:1.31.10-alpine >/dev/null
sleep 2

echec=0
for chemin in /x/customer/login /x/customer/login/ /x/customer/login// //x/customer/login /api/v1/x/customer/auth/password/email; do
  codes=$(docker exec "$conteneur" sh -c 'for i in $(seq 12); do curl -s -o /dev/null -X POST -w "%{http_code} " "http://127.0.0.1$0"; done' "$chemin")
  case "$codes" in
    *429*) echo "ok    $chemin limité" ;;
    *) echo "ÉCHEC $chemin jamais limité : $codes"; echec=1 ;;
  esac
done
exit "$echec"
