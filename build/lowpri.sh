# source this from a build script: lowers this shell's priority so the
# compilers it starts inherit it (other apps stay responsive).
# PRIORITY=BelowNormal (default) | Idle | Normal
PRIORITY="${PRIORITY:-BelowNormal}"
if [ "$PRIORITY" != Normal ] && [ -r "/proc/$$/winpid" ]; then
  powershell.exe -NoProfile -Command "(Get-Process -Id $(cat /proc/$$/winpid)).PriorityClass='$PRIORITY'" >/dev/null 2>&1 || true
fi
