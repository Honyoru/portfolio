#!/usr/bin/env bash
# Construit l'image du portfolio et lance le conteneur sur http://localhost:3000
set -euo pipefail

cd "$(dirname "$0")"

IMAGE=portfolio
CONTAINER=portfolio
ENV_FILE=.env.local

if [ ! -f "$ENV_FILE" ]; then
  echo "Erreur : $ENV_FILE introuvable (il doit contenir CV_ADMIN_KEY)." >&2
  exit 1
fi

echo "==> Build de l'image $IMAGE"
docker build -t "$IMAGE" .

# arrête l'ancien conteneur s'il tourne encore (sinon le port 3000 est déjà pris)
if docker ps -q --filter "name=^${CONTAINER}$" | grep -q .; then
  echo "==> Arrêt de l'ancien conteneur"
  docker stop "$CONTAINER" >/dev/null
fi

echo "==> Lancement du conteneur"
docker run --rm -d --name "$CONTAINER" -p 3000:3000 --env-file "$ENV_FILE" "$IMAGE"

echo "==> Portfolio disponible sur http://localhost:3000"
echo "    Logs : docker logs -f $CONTAINER    Arrêt : docker stop $CONTAINER"
