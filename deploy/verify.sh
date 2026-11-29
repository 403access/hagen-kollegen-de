#!/usr/bin/env bash
# Post-deploy smoke test against production.
# Usage: ./deploy/verify.sh [base-url]
set -uo pipefail

BASE="${1:-https://hagen-kollegen.de}"
FAIL=0

check() { # check <path> <expected-status> [expected-location]
  local path="$1" want="$2" want_loc="${3:-}"
  local out code loc
  out="$(curl -sS -o /dev/null -D - -w '\n%{http_code}' "$BASE$path" 2>/dev/null || true)"
  code="$(printf '%s' "$out" | tail -n1)"
  loc="$(printf '%s' "$out" | grep -i '^location:' | tr -d '\r' | cut -d' ' -f2-)"
  if [ "$code" != "$want" ]; then
    echo "✖ $path → $code (expected $want)"
    FAIL=1
  elif [ -n "$want_loc" ] && [ "$loc" != "$want_loc" ]; then
    echo "✖ $path → $code to '$loc' (expected '$want_loc')"
    FAIL=1
  else
    echo "✔ $path → $code${loc:+ → $loc}"
  fi
}

check "/" 200
check "/kanzlei.html" 200
check "/rechtsgebiete.html" 200
check "/rechtsgebiete/baurecht.html" 200
check "/team.html" 200
check "/kontakt.html" 200
check "/impressum.html" 200
check "/datenschutz.html" 200
check "/robots.txt" 200
check "/sitemap.xml" 200
check "/assets/css/style.css" 200
check "/assets/img/favicon.svg" 200
check "/gibt-es-nicht" 404

# permanent redirects
check "/startd.html" 301 "$BASE/"
check "/impress-d.html" 301 "$BASE/impressum.html"

# headers
say_headers() {
  local h
  h="$(curl -sSI "$BASE/" | tr -d '\r')"
  for name in "strict-transport-security" "content-security-policy" "x-content-type-options" "referrer-policy"; do
    if printf '%s' "$h" | grep -qi "^$name:"; then
      echo "✔ header $name present"
    else
      echo "✖ header $name missing"
      FAIL=1
    fi
  done
  if printf '%s' "$h" | grep -qi "^content-encoding: *gzip\|^content-encoding: *br"; then
    echo "✔ compression active"
  else
    echo "⚠ compression not detected (check Accept-Encoding)"
  fi
}
say_headers

# TLS 1.0/1.1 must be refused
for v in tls1 tls1_1; do
  if curl -sS --"$v" -o /dev/null "$BASE/" >/dev/null 2>&1; then
    echo "✖ $v is still accepted"
    FAIL=1
  else
    echo "✔ $v refused"
  fi
done

echo
[ "$FAIL" = "0" ] && echo "All checks passed." || { echo "Checks failed."; exit 1; }
