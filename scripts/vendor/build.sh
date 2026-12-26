#!/bin/sh
# Builds the two SDKs the app serves from its own origin, then records their
# checksums. Run from anywhere: bash scripts/vendor/build.sh
set -eu
cd "$(dirname "$0")"
npm ci --ignore-scripts --no-audit --no-fund
for name in supabase anthropic; do
  npx --no-install esbuild "entry-$name.js" --bundle --format=esm --platform=browser --target=es2020 \
    --minify --legal-comments=eof --outfile="../../src/vendor/$name.js"
done
(cd ../../src/vendor && sha256sum supabase.js anthropic.js) > SHA256SUMS
cat SHA256SUMS
