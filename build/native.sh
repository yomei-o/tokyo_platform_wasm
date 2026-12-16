#!/bin/sh
# Native build of tools/shot.exe (MSVC) for checking the renderer without a browser.
set -e
. "$(dirname "$0")/lowpri.sh"
cd "$(dirname "$0")/.."
VS="$("/c/Program Files (x86)/Microsoft Visual Studio/Installer/vswhere.exe" -latest -products '*' -property installationPath)"
ARCH="${ARCH:-$( [ "$PROCESSOR_ARCHITECTURE" = ARM64 ] && echo arm64 || echo x64 )}"
mkdir -p build/native
cat > build/native/build.bat <<BAT
@call "$VS\\VC\\Auxiliary\\Build\\vcvarsall.bat" $ARCH >nul
cl /nologo /utf-8 /O2 /EHsc /std:c++17 /fp:fast /MP /Isrc /Ithird_party src\\scene.cpp src\\render.cpp tools\\shot.cpp /Fobuild\\native\\ /Fe:build\\native\\shot.exe
BAT
cmd //c build\\native\\build.bat
