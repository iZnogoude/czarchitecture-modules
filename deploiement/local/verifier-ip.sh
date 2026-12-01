#!/usr/bin/env bash
# Vérifie, sur le banc local, que le back-office compte les visiteurs à leur vraie adresse
# derrière le proxy, et qu'un visiteur ne peut pas en choisir une autre avec
# X-Forwarded-For (ce qui lui permettrait de contourner les limites par IP).
#
# Deux visiteurs simulés, avec une adresse publique (198.51.100.0/24), passent par le faux
# nginx-proxy-manager. La limite d'envoi (5 par minute et par adresse) sert de témoin.
#   deploiement/local/verifier-ip.sh
set -euo pipefail

limite=5
cible="http://198.51.100.2:8095/api/public/reservations/r_verif_ip/annuler"

visiteur() { # <adresse> <X-Forwarded-For inventé ou vide>
  local entete=()
  [ -n "$2" ] && entete=(-H "X-Forwarded-For: $2")
  docker run --rm --network cz-internet-local --ip "$1" --entrypoint curl nginx:1.31.10-alpine \
    -s -o /dev/null -w '%{http_code}' -X POST -H 'Content-Type: application/json' \
    -H 'Accept: application/json' "${entete[@]}" -d '{"jeton":"x"}' "$cible"
}

echec=0
attendu() { # <obtenu> <attendu> <libellé>
  if [ "$1" = "$2" ]; then echo "ok    $3 ($1)"; else echo "ÉCHEC $3 : $1 au lieu de $2"; echec=1; fi
}

# Visiteur A : chaque requête prétend venir d'une autre adresse. Si l'adresse inventée
# était crue, la limite ne se déclencherait jamais.
for i in $(seq 1 "$limite"); do
  attendu "$(visiteur 198.51.100.10 "203.0.113.$i")" 404 "visiteur A, requête $i (adresse inventée 203.0.113.$i)"
done
attendu "$(visiteur 198.51.100.10 "203.0.113.99")" 429 "visiteur A limité malgré une nouvelle adresse inventée"

# Visiteur B : une autre vraie adresse n'est pas touchée par la limite de A (la limite ne
# vise donc pas l'adresse du proxy, commune à tous).
attendu "$(visiteur 198.51.100.11 "")" 404 "visiteur B, non limité"

exit "$echec"
