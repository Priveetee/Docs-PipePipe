#!/bin/sh
# Keeps only the Chinese characters the diagrams use. Run it after changing a Chinese text:
#   bun run diagrams:build && diagrams/subset-font.sh Xiaolai-Regular.ttf
# The font comes from https://github.com/lxgw/kose-font/releases
set -eu
cd "$(dirname "$0")/.."
text=$(mktemp)
sed 's/<[^>]*>//g' docs/diagrams/zh/*.svg > "$text"
uvx --from 'fonttools[woff]' pyftsubset "$1" --text-file="$text" --flavor=woff2 \
    --layout-features='' --output-file=docs/public/fonts/Xiaolai.woff2
rm "$text"
