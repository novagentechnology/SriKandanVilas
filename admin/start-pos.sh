#!/usr/bin/env bash
set -euo pipefail

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PORT="${PORT:-8080}"
URL="http://127.0.0.1:${PORT}/admin.html"

open_browser() {
  sleep 1
  if command -v open >/dev/null 2>&1; then
    open "$URL"
  elif command -v xdg-open >/dev/null 2>&1; then
    xdg-open "$URL" >/dev/null 2>&1 || true
  fi
}

open_browser &

if command -v node >/dev/null 2>&1; then
  exec node "$DIR/pos-server.mjs" --port="$PORT" "$@"
elif command -v python3 >/dev/null 2>&1; then
  cd "$DIR"
  exec python3 -m http.server "$PORT" --bind 127.0.0.1
else
  echo "Please install Node.js or Python 3 to run the local POS server."
  exit 1
fi
