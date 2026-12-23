# czarchitecture-modules

Modules [InvoiceShelf 3](https://github.com/InvoiceShelf/InvoiceShelf) du back-office d'une agence
d'architecture : rendez-vous, demandes du site, projets, documents à workflows, portail des
entreprises.

Le cœur d'InvoiceShelf n'est pas modifié : ces modules passent par le SDK
[`invoiceshelf/modules`](https://github.com/InvoiceShelf/modules). Licence AGPL-3.0-only.

Ce dépôt ne contient **aucune donnée réelle ni aucun secret**. Les valeurs de développement vivent
dans `devenv/.env`, qui n'est jamais commité.

## Organisation

| Dossier | Rôle |
|---|---|
| `Modules/` | Un dossier par module (`module.json`, code, migrations, tests), monté dans `Modules/` du cœur |
| `devenv/` | Environnement de développement Docker : PHP 8.4, nginx, PostgreSQL 18, Mailpit |
| `deploiement/` | Production : image (InvoiceShelf officielle + modules), compose, banc local — voir [deploiement/README.md](deploiement/README.md) |

## Démarrer

Prérequis : Docker et Docker Compose, et un clone du cœur à côté de ce dépôt (`../backoffice`).

```bash
cd devenv
cp .env.example .env        # puis remplir DB_PASSWORD et INSTALL_ADMIN_PASSWORD
./bo demarrer
./bo composer install
./bo artisan key:generate --show   # coller la valeur dans APP_KEY de .env, puis ./bo demarrer
./bo front                  # construit le front (Node 24, pnpm)
./bo installer              # installe InvoiceShelf sans assistant
./bo front-modules          # construit les écrans des modules (dist/)
./bo artisan install:module Evenements 0.1.0
./bo artisan install:module RendezVous 0.2.1
./bo artisan install:module Demandes 0.2.1
./bo artisan install:module Aide 0.7.0
./bo artisan install:module Session 0.2.0
./bo artisan install:module Charte 0.3.0
./bo artisan install:module Devis 0.1.0
./bo artisan install:module BuildingProjects 0.4.0
./bo artisan install:module MailsTest 0.1.0   # facultatif, voir plus bas
./bo n8n-importer           # workflow n8n des e-mails (../n8n), identifiant SMTP Mailpit
```

Modules :

| Module | Rôle |
|---|---|
| `Evenements` | Journal des événements des autres modules (écrits dans la transaction de l'action), poussés à n8n par un webhook signé HMAC-SHA256, avec nouvelles tentatives (`evenements:livrer`, chaque minute) |
| `RendezVous` | Créneaux ouverts par l'agence ; réservation depuis le site (`/api/public/creneaux`, `/api/public/reservations`) ; chevauchements et doubles réservations refusés par PostgreSQL (extension `btree_gist`, superutilisateur requis à l'installation) |
| `Demandes` | Questionnaire de découverte et message court envoyés par le site (`/api/public/demandes`) ; liste et fiche lisible. La définition du questionnaire s'importe en base : `./bo artisan demandes:importer-questionnaire <site.json>` |
| `Aide` | Guide d'utilisation (menu « Aide », en bas) : le site, la connexion, les écrans, les e-mails automatiques, une FAQ ; imprimable. Le contact affiché vient de `AIDE_CONTACT` (`GET /api/v1/aide/reglages`, membre connecté) |
| `Session` | Session perdue devant le portail d'authentification (proxy) : un appel d'API redirigé hors de `/api/` et reçu en HTML recharge la page, qui affiche alors la connexion du portail au lieu d'écrans cassés. Script seul ; tests `node --test Modules/Session/tests/js/*.test.mjs` |
| `Charte` | Back-office et portail client aux couleurs de l'agence, sous `.theme-czarchitecture-gestion` et `.theme-czarchitecture` : couleurs du cœur redéfinies à la racine (`commun.css`, toujours claires : le choix clair/sombre est retiré), polices Montserrat et JetBrains Mono intégrées (SIL OFL, `resources/fonts/`), angles droits, pages de connexion en français. `charte:appliquer --logo=<fichier>` règle thème, titres et logo des deux (SVG statique ou PNG, contrôlé avant publication) ; à relancer sans `--logo` après une mise à jour du module ; le logo de l'agence n'est pas dans ce dépôt. Devis PDF : modèle à la charte (`resources/views/pdf`, polices Montserrat et JetBrains Mono), mentions modifiables dans le menu « Mentions des devis » ; `charte:devis --fichier=<json>` dépose le modèle, règle numéros et dates, ajoute mentions et prestations (données de l'agence, hors de ce dépôt) sans jamais écraser ce qui a été modifié. Tests `node --test Modules/Charte/tests/js/*.test.mjs` |
| `Devis` | Réponse du client à un devis depuis le portail : le cœur (3.0.0-alpha.17) n'affiche ses boutons Accepter et Refuser que pour un brouillon, statut que le portail ne montre jamais. Encadré « Votre réponse » sur un devis envoyé ou consulté, avec confirmation, par l'API du portail du cœur ; s'efface si le cœur affiche ses propres boutons. À retirer quand le correctif sera publié en amont. Tests `node --test Modules/Devis/tests/js/*.test.mjs` |
| `BuildingProjects` | Projets et entreprises du bâtiment : un client, des entreprises par lot, contacts, assurance et alertes d'échéance ; encadré sur la fiche client. Documents versionnés, chacun avec son circuit de validation modifiable en cours de route ; le client accepte ou refuse dans son portail, un e-mail le prévient ; fichiers sur un disque privé. Écrit en anglais, écrans en français et en anglais, sans rien de propre à l'agence, pour être publié à part (voir son README). Fonctionne aussi hors de PostgreSQL |
| `MailsTest` | Mode test : si `MAILS_TEST_VERS` est rempli, tous les e-mails du back-office arrivent dans cette boîte, avec `[CLIENT]`, `[ENTREPRISE]`, `[AGENCE]` ou `[AUTRE]` en tête d'objet et l'adresse prévue dans le nom du destinataire. Vide, il ne fait rien |

RendezVous ajoute le fichier calendrier, l'annulation par lien signé (`/api/public/reservations/{id}/consulter` et `/annuler`), l'annulation par l'agence et un rappel (`RDV_RAPPEL_HEURES`, désactivé tant qu'il est vide).

`n8n/` : le workflow qui reçoit les événements, vérifie la signature et envoie les e-mails (confirmation, annulation, rappel, récapitulatif de demande, notifications à l'agence). Le service `n8n` de `devenv/` l'exécute sur http://localhost:8094 ; `identifiants-dev.json` ne vise que le Mailpit de dev.

Sauf `BuildingProjects`, ces modules utilisent des fonctions propres à PostgreSQL : ils ne tournent pas sur MySQL ni SQLite.

| Service | Adresse |
|---|---|
| Back-office | http://localhost:8092 |
| Mailpit | http://localhost:8093 |
| n8n | http://localhost:8094 |

## Tests

```bash
./bo tests Modules          # tests Pest des modules, sur PostgreSQL, dans la base de tests dédiée
./bo tests-prod Modules     # les mêmes, avec le PHP de l'image de production (construite avant)
```

Les tests vérifient l'API HTTP (réponses, droits, transitions), jamais l'intérieur du code.
