# Déploiement du back-office

Production (et recette) du back-office sur un serveur Docker, derrière un reverse proxy
(nginx-proxy-manager). Le site public a son propre conteneur, dans son dépôt.

| Fichier | Rôle |
|---|---|
| `Dockerfile` | Image officielle d'InvoiceShelf épinglée par empreinte + nos modules (sans tests), préparée pour une racine en lecture seule |
| `compose.yml` | Projet `czarchitecture-prod` : `app` (cœur + planificateur intégré), `db` (PostgreSQL 18.7), `n8n` dédié, `authelia` (double authentification), `mail` (Mailpit, profil `recette`) |
| `initdb/` | Premier démarrage de PostgreSQL : rôle ordinaire propriétaire de la base (jamais le superutilisateur) |
| `.env.example` | Modèle du `.env`, créé et rempli **sur le serveur** (secrets générés là-bas, `chmod 600`) |
| `local/` | Banc local : faux nginx-proxy-manager, visiteurs simulés, vérification de l'adresse IP |

## Choix

- **Racine en lecture seule**, aucune capacité Linux, utilisateur `www-data`. Seuls le
  volume `stockage` et quelques `tmpfs` sont inscriptibles.
- **Mode géré** (`INVOICESHELF_MANAGED=true`) : stockage, sauvegardes, courrier, modules
  et mises à jour sont verrouillés dans l'interface. Les modules viennent de l'image.
- **Variables listées une à une** pour `app` : il ne reçoit ni le mot de passe du
  superutilisateur PostgreSQL ni la clé de n8n.
- **`btree_gist`** est une extension « de confiance » : le rôle de l'application, propriétaire
  de la base, la crée pendant la migration du module RendezVous. Aucun superutilisateur.
- **Noms internes uniques** (`cz-db`, `cz-n8n`, `cz-mail`, alias sur le réseau `interne`) :
  `app` et `authelia` sont aussi sur le réseau du proxy, partagé avec d'autres piles. Un nom
  court (`n8n`, `mail`, `db`) y serait résolu chez un voisin du même nom dès que le nôtre est
  arrêté, et les événements signés partiraient chez lui. Avec ces alias, un service arrêté
  donne « nom introuvable » (vérifié sur le banc et en recette). Juste après un redémarrage
  de n8n, un 404 passager est normal (webhooks pas encore actifs) : le réessai le rattrape.
- **Aucun port publié** pour `app` : le proxy le joint par son réseau (`RESEAU_PROXY`).
  n8n et Mailpit écoutent sur `127.0.0.1` seulement (tunnel SSH).
- **TRUSTED_PROXIES** reste au réglage amont : `local/verifier-ip.sh` montre qu'une adresse
  inventée dans `X-Forwarded-For` n'est pas crue derrière le proxy.
- **Nom de projet distinct du dev** (`czarchitecture-bo`) : sur une même machine, les deux
  ne partagent jamais conteneurs ni volumes.

## Première installation

Depuis `deploiement/`, avec `dc="docker compose --env-file .env -f compose.yml"`
(ajouter `--profile recette` en recette) :

```bash
cp .env.example .env && chmod 600 .env       # puis remplir, secrets générés ici
$dc up -d --build
$dc exec app php artisan invoiceshelf:install --admin-email=… --admin-password=… \
    --company=… --currency=EUR --timezone=Europe/Paris --language=fr --no-interaction
$dc exec app php artisan install:module Evenements 0.1.0
$dc exec app php artisan install:module RendezVous 0.2.1
$dc exec app php artisan install:module Demandes 0.2.1
$dc exec app php artisan install:module Aide 0.7.0
$dc exec app php artisan install:module Session 0.2.0
$dc exec app php artisan install:module Charte 0.3.0
$dc exec app php artisan install:module Devis 0.1.0
$dc exec app php artisan install:module BuildingProjects 0.4.0
$dc exec app php artisan install:module MailsTest 0.1.0
$dc restart app                              # obligatoire : les routes sont mises en cache au démarrage
```

Questionnaire du site (la racine est en lecture seule : le fichier passe par `/tmp`) :

```bash
docker exec -i czarchitecture-prod-app-1 sh -c 'cat > /tmp/site.json' < <site>/src/content/site.json
$dc exec app php artisan demandes:importer-questionnaire /tmp/site.json
```

Charte du back-office et du portail client (logo de l'agence, gardé hors du dépôt ; SVG statique ou PNG) :

```bash
docker exec -i czarchitecture-prod-app-1 php artisan charte:appliquer --logo=- < <logo>.svg
```

Page de connexion d'Authelia (facultatif ; ni couleurs ni polices ne s'y changent) : déposer
`logo.png` (fond transparent) et `favicon.ico` dans `<dossier privé>/assets`, lisibles par le
compte 8000, **puis** mettre `AUTHELIA_LOGO_DOSSIER=/secrets/assets` dans `.env` et relancer
`authelia`. Dossier indiqué mais absent : Authelia ne démarre pas.

Devis (mentions et prestations de l'agence, gardées hors du dépôt ; relançable, ne remplace
rien de ce qui a été modifié dans l'interface) :

```bash
docker exec -i czarchitecture-prod-app-1 php artisan charte:devis --fichier=- < <devis>.json
```

Mode test des e-mails : `MAILS_TEST_VERS=<boîte>` dans `.env`, puis `$dc up -d app`. Tout ce qu'envoie le
back-office arrive dans cette boîte, l'objet commençant par `[CLIENT]`, `[ENTREPRISE]`, `[AGENCE]` ou
`[AUTRE]`. Pour le couper : vider la ligne, puis `$dc up -d app`. Ni n8n ni Authelia ne sont concernés.

Workflow n8n. En recette, l'identifiant SMTP de dev vise le Mailpit du compose (`cz-mail:1025`).
En production, importer à la place l'identifiant du SMTP de l'agence, qui n'est jamais versionné :

```bash
$dc exec n8n n8n import:credentials --input=/workflows/identifiants-dev.json
$dc exec n8n n8n import:workflow --input=/workflows/cz-evenements.json
$dc exec n8n n8n publish:workflow --id=czEvenementsBO01
$dc restart n8n
```

## Authelia (double authentification)

Tout `gestion.<domaine>` passe par Authelia (mot de passe + application TOTP ; `AUTHELIA_NIVEAU=one_factor` pour le mot de passe seul, en recette sans vraie donnée), sauf :
`/api/public/*` (site public), `/customer/(invoices|estimates|payments)/*` (liens des
devis, factures et reçus envoyés aux clients, protégés par leur jeton) et les fichiers
statiques `/build/*`, `/favicons/*`, `/modules/(scripts|styles)/*` (code public), et `/up` (page de santé, pour la surveillance). Règles : `authelia/configuration.yml`.

| Fichier | Rôle |
|---|---|
| `authelia/configuration.yml` | Configuration publique, sans secret (valeurs du serveur par l'environnement) |
| `authelia/preparer.sh` | Crée le dossier privé, les secrets (jamais affichés, jamais remplacés) et les textes français de la page |
| `authelia/gabarits/` | E-mails d'Authelia en français (code de vérification, alerte de sécurité) |
| `authelia/ajouter-compte.sh` | Ajoute un compte ; le mot de passe est tapé deux fois, sans écho |
| `npm/gestion-avance.conf` | Bloc à coller dans l'onglet « Advanced » de l'hôte `gestion` de nginx-proxy-manager |

Sur le serveur, depuis `deploiement/` (le dossier privé est hors du dépôt) :

```bash
authelia/preparer.sh <dossier privé>
authelia/ajouter-compte.sh <dossier privé> <identifiant> <e-mail> "<Nom>"
echo "OIDC_CLIENT_SECRET=$(cat <dossier privé>/oidc_client)" >> .env   # une seule fois (connexion unique)
$dc up -d authelia                           # puis $dc restart authelia après chaque nouveau compte
```

Dans nginx-proxy-manager, hôte `gestion.<domaine>` : scheme `http`, Forward Hostname
`czarchitecture-prod-app-1`, port `8080`, Block Common Exploits, certificat Let's Encrypt
avec Force SSL et HTTP/2 ; onglet « Advanced » : le contenu de `npm/gestion-avance.conf`.

À la première connexion, la personne enregistre son application TOTP : Authelia lui envoie
d'abord un code par e-mail (en recette, il arrive dans Mailpit). Authelia limite les
demandes répétées de ce code (attente de quelques minutes).

**Une seule connexion.** Le back-office ne montre pas sa propre page : il demande à Authelia
qui est connecté (OpenID Connect, réglages `OIDC_*` de `compose.yml`), et le module `Session`
y envoie directement. On se connecte avec l'adresse e-mail ou l'identifiant.
- Le compte doit exister des deux côtés avec la **même adresse e-mail** ; Authelia n'en crée
  aucun dans le back-office. Compte retiré puis recréé dans Authelia et refusé ensuite :
  `$dc exec app php artisan sso:unlink <e-mail>`.
- `APP_URL` doit être l'adresse `https://gestion.<domaine>`, sinon l'API refuse la session.
- La déconnexion ferme les deux sessions.
- Si la liaison échoue, la page de connexion du back-office s'affiche en secours, avec le mot
  de passe du back-office. `OIDC_CLIENT_SECRET` vide : retour aux deux connexions.

Points notables :
- Le préfixe `AUTHELIA_` est réservé à Authelia : nos valeurs passent par `CZ_*` dans le
  conteneur (filtre `template`).
- La racine est en lecture seule : `/app/.healthcheck.env`, qu'Authelia réécrit au
  démarrage et sans lequel il refuse de démarrer, est redirigé vers `/dev/null` ; le
  contrôle de santé est redéfini dans `compose.yml`.
- Pas de changement ni de réinitialisation de mot de passe dans Authelia (liste des comptes
  en lecture seule) : pour changer un mot de passe, retirer le compte de `utilisateurs.yml`
  puis le recréer avec `ajouter-compte.sh`.
- Réinitialiser le TOTP d'une personne (téléphone perdu) :
  `$dc exec --user 8000:8000 authelia authelia storage user totp delete <identifiant> --config /etc/authelia/configuration.yml`
- SMTP de production avec identifiant : ajouter `AUTHELIA_NOTIFIER_SMTP_USERNAME` et
  `AUTHELIA_NOTIFIER_SMTP_PASSWORD_FILE=/secrets/smtp_mot_de_passe` au service.

## Sauvegarde et restauration

À sauvegarder chaque nuit (la sauvegarde elle-même est celle de l'hébergeur) :

| Donnée | Méthode |
|---|---|
| Base PostgreSQL (volume `pgdata`) | `docker exec czarchitecture-prod-db-1 pg_dump -U postgres -d czarchitecture -Fc`, gardé seulement si `pg_restore --list` le lit ; jamais de copie brute du volume |
| Base n8n (`n8ndata/database.sqlite`) et base Authelia (`authelia/authelia.sqlite3`) | API de sauvegarde SQLite (source ouverte en lecture seule) + `PRAGMA integrity_check` |
| Volume `stockage` | Copie, sans `framework/cache`, `framework/sessions`, `framework/views` (régénérés) |
| Reste du volume `n8ndata` | Copie, sans la base vivante |
| Dossier de déploiement, `.env`, dossier privé d'Authelia | Copie (secrets : la sauvegarde doit être chiffrée) |

Restauration sur un serveur neuf, depuis `deploiement/` :

```bash
# 1. Remettre le dossier de déploiement, le .env et le dossier privé d'Authelia.
# 2. Démarrer la base seule : l'initialisation recrée le rôle et la base vides.
$dc up -d db
# 3. Recharger le dump (propriétaire : le rôle de l'application).
docker exec -i czarchitecture-prod-db-1 pg_restore -U postgres -d czarchitecture \
    --no-owner --role=<APP_DB_USER> --exit-on-error < czarchitecture.dump
# 4. Remettre les fichiers dans les volumes, conteneurs arrêtés (docker run --rm -v …) :
#    stockage, dossier n8n + instantané renommé database.sqlite (propriétaire 1000:1000),
#    instantané Authelia renommé authelia.sqlite3 (propriétaire 8000:8000).
# 5. Tout démarrer.
$dc up -d
```

## Mise à jour

Nouvelle valeur de `VERSION_BO`, puis `$dc up -d --build`. Au démarrage, l'image lance les
migrations (cœur et modules activés) et reconstruit ses caches.

## Portail client (hôte à lui, sans Authelia)

Les clients se connectent sur `portail.<domaine>` (`CUSTOMER_PORTAL_URL=https://portail.<domaine>`
dans le `.env`). Cet hôte ne sert que le portail, les pages publiques des documents et leurs PDF :
la connexion de l'équipe, le back-office et son API y répondent 404 (cœur, `RestrictPortalHost`),
et les liens clients ouverts sur `gestion` y sont renvoyés (301). Le lien « Code source » du menu
du client (AGPL) vise ce dépôt (`INVOICESHELF_SOURCE_URL`).

Dans nginx-proxy-manager :
- fichier `/data/nginx/custom/http_top.conf` (dossier de données de NPM) : le contenu de
  `npm/portail-http.conf` (zones de limitation, noms `cz_*`), puis redémarrer NPM ;
- hôte `portail.<domaine>` : scheme `http`, Forward Hostname `czarchitecture-prod-app-1`, port
  `8080`, Block Common Exploits, certificat Let's Encrypt avec Force SSL et HTTP/2, **sans**
  Authelia ; onglet « Advanced » : le contenu de `npm/portail-avance.conf`.

Le cœur ne limite pas les essais de connexion des clients : NPM refuse (429) au-delà de
5 essais d'affilée par adresse (puis un toutes les 12 s), et de 3 demandes de mot de passe
oublié (puis une toutes les 30 s). Sous `/storage`, seul le dossier de la charte est servi.

## Banc local

Reproduit la production sur un poste, sans rien publier. Le back-office est sur
http://localhost:8095, le site sur http://localhost:8096, n8n sur 8097 et Mailpit sur 8098
(tous sur 127.0.0.1). https://gestion.czarchitecture.localhost (port 443, certificat
autosigné) reproduit l'hôte NPM avec Authelia ; compte de test `agence-test`, mot de passe
dans `local/authelia-test.txt` (pour la connexion unique, créer un compte Authelia avec
l'e-mail d'un compte du back-office). https://portail.czarchitecture.localhost reproduit l'hôte
du portail client (`CUSTOMER_PORTAL_URL` du `.env` local), avec les limites de NPM. Pour s'y connecter au back-office, relancer `app` avec
`APP_URL=https://gestion.czarchitecture.localhost SESSION_SECURE_COOKIE=true` devant la
commande compose.

```bash
local/preparer.sh <dépôt du site>            # .env locaux, secrets générés, jamais commités
docker compose -f local/compose.proxy.yml up -d
docker compose --env-file local/.env -f compose.yml --profile recette up -d --build
# site : dans <dépôt du site>/deploiement, docker compose --env-file .env -f compose.yml up -d --build
local/verifier-ip.sh                         # vraie adresse des visiteurs, X-Forwarded-For inventé ignoré
local/verifier-limites.sh                    # limites du portail, variantes d'adresse comprises (sans banc)
```

Tests de bout en bout du site contre ce banc (dans le dépôt du site) :
`E2E_BO_URL=http://localhost:8095 E2E_SITE_URL=http://localhost:8096 E2E_MAILPIT_URL=http://localhost:8098 E2E_BO_EMAIL=… E2E_BO_PASSWORD=… npx playwright test -c playwright.bout-en-bout.config.js`
(des créneaux doivent être ouverts).

Tests des modules avec le PHP de l'image de production : `devenv/bo tests-prod Modules`.
