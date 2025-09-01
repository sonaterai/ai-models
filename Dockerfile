# Dockerfile
ARG N8N_TAG=1.108.2
FROM docker.n8n.io/n8nio/n8n:${N8N_TAG}


USER root
# n8n est basé sur Alpine → apk
RUN apk update && apk add --no-cache ffmpeg

# (optionnel) vérif rapide
# RUN ffmpeg -version

USER node