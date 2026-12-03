#!/bin/sh
# Renders scripts/og/og.html to public/og.png (1200×630) with headless Chrome.
set -e
cd "$(dirname "$0")/../.."
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars \
  --window-size=1200,630 --allow-file-access-from-files --virtual-time-budget=3000 \
  --screenshot="$PWD/public/og.png" "file://$PWD/scripts/og/og.html" 2>/dev/null
echo "wrote public/og.png"
