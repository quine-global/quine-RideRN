#!/bin/sh
# Starts dispatch and the web dev server, waits for both, runs the Cypress command
# given ($1), then stops them. Ports: E2E_DISPATCH_PORT (8787) and E2E_WEB_PORT (8090),
# so CI jobs sharing a host don't collide.
set -e
export E2E_DISPATCH_PORT="${E2E_DISPATCH_PORT:-8787}"
export E2E_WEB_PORT="${E2E_WEB_PORT:-8090}"
# Phones find dispatch at the page's host on 8787 unless told otherwise.
if [ "$E2E_DISPATCH_PORT" != 8787 ]; then
  export EXPO_PUBLIC_DISPATCH_URL="ws://localhost:$E2E_DISPATCH_PORT"
fi
PORT="$E2E_DISPATCH_PORT" exec start-server-and-test \
  dispatch "http-get://localhost:$E2E_DISPATCH_PORT/state" \
  sim:web "http://localhost:$E2E_WEB_PORT" \
  "$1"
