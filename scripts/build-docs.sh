#!/usr/bin/env bash
# Checks content/ and writes docs/KUNSKAP.md and docs/OVNINGAR.md. Run from the repo root.
set -euo pipefail
out="$(mktemp -d)"
tsc --strict --target es2022 --module commonjs --moduleResolution bundler --skipLibCheck \
  --lib es2022 --rootDir . --outDir "$out" scripts/build-docs.ts scripts/node-shim.d.ts
node "$out/scripts/build-docs.js"
rm -rf "$out"
