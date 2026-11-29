#!/usr/bin/env bash
# ============================================================================
#  hagen-kollegen.de — atomic deploy
# ============================================================================
#  Uploads site/ into a timestamped release directory and flips a symlink.
#  The previous release stays on disk, so a rollback is one command:
#
#      ./deploy/deploy.sh rollback
#
#  Requirements
#    - rsync + ssh on the machine that runs this script
#    - SSH (or SFTP-only, see MODE=simple) access to the host
#    - DEPLOY_HOST, DEPLOY_USER and optionally DEPLOY_PATH in the environment
#
#  Usage
#      DEPLOY_HOST=... DEPLOY_USER=... ./deploy/deploy.sh
#      DRY_RUN=1 ./deploy/deploy.sh          # show what would happen
#      MODE=simple ./deploy/deploy.sh        # rsync into the document root
#      ./deploy/deploy.sh rollback           # switch back one release
# ============================================================================
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

MODE="${MODE:-release}"
DRY_RUN="${DRY_RUN:-0}"
DEPLOY_PATH="${DEPLOY_PATH:-/var/www/hagen-kollegen.de}"
STAMP="$(date -u +%Y%m%d-%H%M%S)"
REMOTE="${DEPLOY_USER:?DEPLOY_USER is required}@${DEPLOY_HOST:?DEPLOY_HOST is required}"

say() { printf '\n\033[1m▸ %s\033[0m\n' "$*"; }
run() { if [ "$DRY_RUN" = "1" ]; then echo "  [dry-run] $*"; else eval "$@"; fi; }

# ---------------------------------------------------------------- rollback --
if [ "${1:-}" = "rollback" ]; then
  say "Rolling back to the previous release"
  run "ssh '$REMOTE' 'cd $DEPLOY_PATH/releases && ls -1dt */ | sed -n 2p'"
  PREV="$(ssh "$REMOTE" "cd $DEPLOY_PATH/releases && ls -1dt */ | sed -n 2p" | tr -d '/')"
  [ -n "$PREV" ] || { echo "No previous release found."; exit 1; }
  run "ssh '$REMOTE' 'ln -sfn $DEPLOY_PATH/releases/$PREV $DEPLOY_PATH/.current.tmp && mv -Tf $DEPLOY_PATH/.current.tmp $DEPLOY_PATH/current'"
  say "Now serving $PREV"
  exit 0
fi

# ----------------------------------------------------------------- preflight --
say "Quality gates"
node scripts/check.mjs --strict
if command -v html-validate >/dev/null 2>&1; then
  html-validate "site/**/*.html"
else
  npx --yes html-validate@9 "site/**/*.html"
fi

say "Deploying site/ to $REMOTE:$DEPLOY_PATH ($MODE)"

if [ "$MODE" = "simple" ]; then
  # For hosts that only expose SFTP/rsync without shell access.
  run "rsync -az --delete --exclude '.DS_Store' site/ '$REMOTE:$DEPLOY_PATH/site/'"
else
  # Atomic release: upload next to the live tree, then swap the symlink.
  run "ssh '$REMOTE' 'mkdir -p $DEPLOY_PATH/releases/$STAMP'"
  run "rsync -az --delete --exclude '.DS_Store' site/ '$REMOTE:$DEPLOY_PATH/releases/$STAMP/'"
  run "ssh '$REMOTE' 'ln -sfn $DEPLOY_PATH/releases/$STAMP $DEPLOY_PATH/.current.tmp && mv -Tf $DEPLOY_PATH/.current.tmp $DEPLOY_PATH/current'"
  # Keep the five most recent releases, delete the rest.
  run "ssh '$REMOTE' 'cd $DEPLOY_PATH/releases && ls -1dt */ | tail -n +6 | xargs -r rm -rf'"
fi

# ------------------------------------------------------------------- verify --
say "Verifying"
if [ "$DRY_RUN" = "1" ]; then
  echo "  [dry-run] skipping HTTP checks"
  exit 0
fi

sleep 2
./deploy/verify.sh

say "Done. Release: $STAMP"
