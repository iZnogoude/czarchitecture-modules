#!/usr/bin/env bash
# Crée le dossier privé d'Authelia et ses trois secrets (générés ici, jamais affichés).
# Ne remplace jamais un secret existant : en changer un déconnecte tout le monde
# (session) ou rend illisibles les applications TOTP enregistrées (chiffrement_stockage).
#   deploiement/authelia/preparer.sh <dossier privé>      (AUTHELIA_PRIVE du .env)
# Ensuite : ajouter-compte.sh pour chaque personne.
set -euo pipefail
dossier="${1:?usage: $0 <dossier privé>}"

(umask 077 && mkdir -p "$dossier")
for secret in session chiffrement_stockage jwt; do
  if [ ! -e "$dossier/$secret" ]; then
    (umask 077 && openssl rand -hex 64 > "$dossier/$secret")
    echo "secret créé : $dossier/$secret"
  fi
done

# Logo et icône de la page de connexion (logo.png, favicon.ico) : facultatifs.
(umask 077 && mkdir -p "$dossier/assets")

# Authelia lit ce dossier sous le compte 8000 (PUID/PGID de compose.yml).
if [ "$(id -u)" = 0 ]; then
  chown -R 8000:8000 "$dossier"
fi
