#!/bin/sh
# docs/tokyo.{js,wasm}: the C++ renderer for the page. EMSDK=<emsdk dir> to override.
set -e
. "$(dirname "$0")/lowpri.sh"
cd "$(dirname "$0")/.."
EMSDK="${EMSDK:-/c/prog/emsdk/emsdk}"
EMDIR="$EMSDK/upstream/emscripten"
EXE=""; [ -x "$EMDIR/emcc.exe" ] && EXE=".exe"
COMMON="src/scene.cpp src/render.cpp src/app.cpp -Isrc -O3 -msimd128 -ffast-math -std=c++17
  -s MODULARIZE=1 -s EXPORT_NAME=createTokyo -s ENVIRONMENT=web,worker,node
  -s ALLOW_MEMORY_GROWTH=1 -s MAXIMUM_MEMORY=4GB -s INITIAL_MEMORY=256MB -s STACK_SIZE=2MB
  -s EXPORTED_FUNCTIONS=_malloc,_free
  -s EXPORTED_RUNTIME_METHODS=ccall,HEAPU8,HEAPF32,wasmMemory"
# Single thread: works everywhere.
"$EMDIR/emcc$EXE" $COMMON -o docs/tokyo.js
# Threads: needs a cross-origin isolated page (docs/sw.js adds the headers).
"$EMDIR/emcc$EXE" $COMMON -pthread -s PTHREAD_POOL_SIZE='Math.min(8,navigator.hardwareConcurrency||4)' \
  -Wno-pthreads-mem-growth -o docs/tokyo_mt.js
echo "built docs/tokyo{,_mt}.{js,wasm}"
