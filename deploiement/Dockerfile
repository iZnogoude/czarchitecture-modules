# syntax=docker/dockerfile:1
# Image de production du back-office CZArchitecture : l'image officielle d'InvoiceShelf,
# épinglée par son empreinte, plus nos modules. Rien du cœur n'est modifié.
#
#   docker build -f deploiement/Dockerfile -t czarchitecture-bo:<version> .   (depuis la racine du dépôt)
#
# IMAGE_COEUR permet de partir d'une image construite depuis le fork si un correctif du
# cœur devait passer avant sa publication en amont.
ARG IMAGE_COEUR=invoiceshelf/invoiceshelf:3.0.0-alpha.17@sha256:b2e2c9a63f0abf6ce6974a8731b0ab6e6b671bb497df36ad7a0a36b0e8b7281d
FROM ${IMAGE_COEUR}

# Racine en lecture seule : la configuration nginx de l'image de base est rendue à la
# construction (elle l'est sinon au démarrage, ce qu'une racine en lecture seule refuse),
# et le journal d'erreurs part sur stderr. Même préparation que le test amont
# docker/production/readonly-smoke.sh.
USER root
RUN S6_INITIALIZED=true /etc/entrypoint.d/10-init-webserver-config.sh \
    && ln -sf /dev/stderr /var/log/nginx/error.log
USER www-data

# Nos modules, sans leurs tests (voir Dockerfile.dockerignore). Leur activation vit en
# base : ils s'installent une fois (install:module), puis chaque image les reprend.
COPY --chown=www-data:www-data Modules/ /var/www/html/Modules/
