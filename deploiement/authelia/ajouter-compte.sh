#!/usr/bin/env bash
# Ajoute un compte à la liste d'Authelia (utilisateurs.yml du dossier privé).
#   deploiement/authelia/ajouter-compte.sh <dossier privé> <identifiant> <e-mail> "<nom affiché>"
# Le mot de passe est demandé deux fois par Authelia, sans écho : il n'apparaît ni à
# l'écran, ni dans l'historique, ni dans le fichier (seulement son empreinte argon2id).
# Sans terminal (banc local seulement), il est lu sur l'entrée standard.
# Prise en compte : redémarrer le service authelia.
set -euo pipefail
dossier="${1:?usage: $0 <dossier privé> <identifiant> <e-mail> \"<nom affiché>\"}"
identifiant="${2:?identifiant manquant}"
email="${3:?e-mail manquant}"
nom="${4:?nom affiché manquant}"
image="authelia/authelia:4.39.28@sha256:bd97cff4fcbf715b5ff1f9ae286afbe6033afce385302520b0368122d43a6f54"
fichier="$dossier/utilisateurs.yml"

[[ "$identifiant" =~ ^[a-z0-9._-]+$ ]] || { echo "identifiant : minuscules, chiffres, . _ - seulement" >&2; exit 1; }
[[ "$email" =~ ^[^@[:space:]\']+@[^@[:space:]\']+$ ]] || { echo "e-mail invalide" >&2; exit 1; }
[[ "$nom" != *"'"* ]] || { echo "nom affiché : pas d'apostrophe droite (')" >&2; exit 1; }
if [ -e "$fichier" ] && grep -q "^  $identifiant:$" "$fichier"; then
  echo "le compte « $identifiant » existe déjà" >&2; exit 1
fi

if [ -t 0 ]; then
  # L'invite d'Authelia doit rester visible : sa sortie est recopiée vers le terminal
  # (tee /dev/tty) en même temps qu'elle est lue pour en extraire l'empreinte.
  sortie=$(docker run --rm -it "$image" authelia crypto hash generate argon2 | tee /dev/tty | tr -d '\r')
else
  mdp=$(cat)
  sortie=$(docker run --rm "$image" authelia crypto hash generate argon2 --password "$mdp")
  unset mdp
fi
empreinte=$(printf '%s\n' "$sortie" | sed -n 's/^Digest: //p')
[[ "$empreinte" == '$argon2id$'* ]] || { echo "empreinte non obtenue" >&2; exit 1; }

(umask 077
 [ -e "$fichier" ] || printf 'users:\n' > "$fichier"
 cat >> "$fichier" <<EOF
  $identifiant:
    disabled: false
    displayname: '$nom'
    email: '$email'
    password: '$empreinte'
    groups: []
EOF
)
if [ "$(id -u)" = 0 ]; then
  chown 8000:8000 "$fichier"
fi
echo "compte « $identifiant » ajouté à $fichier"
