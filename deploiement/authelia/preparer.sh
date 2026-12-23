#!/usr/bin/env bash
# Crée le dossier privé d'Authelia et ses secrets (générés ici, jamais affichés).
# Ne remplace jamais un secret existant : en changer un déconnecte tout le monde
# (session) ou rend illisibles les applications TOTP enregistrées (chiffrement_stockage).
#   deploiement/authelia/preparer.sh <dossier privé>      (AUTHELIA_PRIVE du .env)
# Ensuite : ajouter-compte.sh pour chaque personne.
set -euo pipefail
dossier="${1:?usage: $0 <dossier privé>}"

(umask 077 && mkdir -p "$dossier")
for secret in session chiffrement_stockage jwt oidc_hmac oidc_client; do
  if [ ! -e "$dossier/$secret" ]; then
    (umask 077 && openssl rand -hex 64 > "$dossier/$secret")
    echo "secret créé : $dossier/$secret"
  fi
done

# Connexion unique : clé de signature, et empreinte du secret partagé avec le back-office.
image="authelia/authelia:4.39.28@sha256:bd97cff4fcbf715b5ff1f9ae286afbe6033afce385302520b0368122d43a6f54"
if [ ! -s "$dossier/oidc_cle.pem" ]; then
  (umask 077 && openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:2048 -out "$dossier/oidc_cle.pem" 2>/dev/null)
  echo "clé créée : $dossier/oidc_cle.pem"
fi
if [ ! -s "$dossier/oidc_client_empreinte" ]; then
  empreinte=$(docker run --rm "$image" authelia crypto hash generate pbkdf2 --variant sha512 \
    --password "$(cat "$dossier/oidc_client")" | sed -n 's/^Digest: //p')
  [[ "$empreinte" == '$pbkdf2'* ]] || { echo "empreinte du secret OIDC non obtenue" >&2; exit 1; }
  (umask 077 && printf '%s' "$empreinte" > "$dossier/oidc_client_empreinte")
  echo "empreinte créée : $dossier/oidc_client_empreinte"
fi

# Logo et icône de la page de connexion (logo.png, favicon.ico) : facultatifs.
(umask 077 && mkdir -p "$dossier/assets")
# Textes français de cette page : ceux d'Authelia 4.39.28 (licence Apache 2.0), où
# l'identifiant est appelé « Adresse e-mail ». À reprendre en montant Authelia. Lus
# seulement si AUTHELIA_LOGO_DOSSIER est renseigné.
for langue in fr fr-FR; do
  (umask 077 && mkdir -p "$dossier/assets/locales/$langue" \
    && cp "$(dirname "$0")/locales/portal.fr.json" "$dossier/assets/locales/$langue/portal.json")
done

# Authelia lit ce dossier sous le compte 8000 (PUID/PGID de compose.yml).
if [ "$(id -u)" = 0 ]; then
  chown -R 8000:8000 "$dossier"
fi
