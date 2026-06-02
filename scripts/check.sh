#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${BASE_URL:-http://127.0.0.1:1337}"

echo "== direct API works =="
curl -i "$BASE_URL/api/ping" | sed -n '1,20p'

echo
echo "== SSR page should also work, but reproduces the loopback failure =="
curl -i "$BASE_URL/" | sed -n '1,80p'
