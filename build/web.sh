#!/bin/sh
# Everything the page needs: assets, the JS bundle (original TS + loader), the WASM.
set -e
cd "$(dirname "$0")/.."
(cd bake && [ -d node_modules ] || npm ci)
(cd bake && node sky.mjs && node assets.mjs >/dev/null && node web.mjs)
sh build/wasm.sh
