#!/bin/sh
# Copy the last commit to a Docker host and serve it:  tools/deploy.sh user@host
set -e
HOST=${1:?usage: tools/deploy.sh user@host}
cd "$(dirname "$0")/.."
[ -z "$(git status --porcelain)" ] || echo "note: uncommitted changes are not deployed"
git -c core.autocrlf=false archive HEAD | ssh "$HOST" '
  set -e
  mkdir -p /opt/stacks/football && cd /opt/stacks/football
  rm -rf new && mkdir new && tar -xf - -C new
  cp new/tools/server/compose.yaml new/tools/server/nginx.conf .
  rm -rf new/tools new/README.md new/.github
  rm -rf old; if [ -d site ]; then mv site old; fi
  mv new site; rm -rf old
  docker compose up -d --force-recreate --quiet-pull 2>&1 | tail -1
'
echo "deployed $(git rev-parse --short HEAD) to $HOST, port 8103"
