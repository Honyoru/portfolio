#!/usr/bin/env bash
# Lance le portfolio sur http://localhost:3000
#   ./docker-run.sh        → mode prod (build complet de l'image)
#   ./docker-run.sh dev    → mode dev (sources montées, hot reload, pas de rebuild)
set -euo pipefail

cd "$(dirname "$0")"

IMAGE=portfolio
CONTAINER=portfolio
ENV_FILE=.env.local
MODE="${1:-prod}"

if [ ! -f "$ENV_FILE" ]; then
  echo "Erreur : $ENV_FILE introuvable (il doit contenir CV_ADMIN_KEY)." >&2
  exit 1
fi

# arrête l'ancien conteneur prod s'il tourne encore (sinon le port 3000 est déjà pris)
stop_prod() {
  if docker ps -q --filter "name=^${CONTAINER}$" | grep -q .; then
    echo "==> Arrêt du conteneur prod"
    docker stop "$CONTAINER" >/dev/null
  fi
}

if [ "$MODE" = "dev" ]; then
  stop_prod
  echo "==> Mode dev : http://localhost:3000 (Ctrl+C pour arrêter)"
  # -V : recrée le volume node_modules, pour prendre en compte un changement de package.json
  exec docker compose up --build -V
fi

# en prod, libère le port si le conteneur dev tourne
docker compose down 2>/dev/null || true

echo "==> Build de l'image $IMAGE"
docker build -t "$IMAGE" .

stop_prod

echo "==> Lancement du conteneur"
docker run --rm -d --name "$CONTAINER" -p 3000:3000 --env-file "$ENV_FILE" "$IMAGE"

echo "==> Portfolio disponible sur http://localhost:3000"
echo "    Logs : docker logs -f $CONTAINER    Arrêt : docker stop $CONTAINER"
