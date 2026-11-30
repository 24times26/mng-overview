#!/usr/bin/env bash
# Creates one GitHub repo per door in the 24times26 org from apps/NN-slug/
# and pushes the scaffold (README.md, PROMPT.md, index.html) as the first commit.
#
# Needs: git, GitHub CLI (gh) logged in with rights to create repos in the org.
#
#   ./scripts/create-repos.sh                  # create all 24 (public)
#   DRY_RUN=1 ./scripts/create-repos.sh        # only show what would happen
#   VISIBILITY=private ./scripts/create-repos.sh
#   PAGES=1 ./scripts/create-repos.sh          # also enable GitHub Pages (main, /)
#   ./scripts/create-repos.sh 01-trocken-fenster 02-doodle-relay   # only these
set -euo pipefail

ORG="${ORG:-24times26}"
VISIBILITY="${VISIBILITY:-public}"
DRY_RUN="${DRY_RUN:-0}"
PAGES="${PAGES:-0}"
APPS_DIR="$(cd "$(dirname "$0")/../apps" && pwd)"

run() { if [ "$DRY_RUN" = "1" ]; then echo "  [dry-run] $*"; else "$@"; fi; }

if [ "$DRY_RUN" != "1" ]; then
  command -v gh >/dev/null || { echo "gh (GitHub CLI) fehlt: https://cli.github.com"; exit 1; }
  gh auth status >/dev/null 2>&1 || { echo "Bitte zuerst: gh auth login"; exit 1; }
fi

if [ "$#" -gt 0 ]; then repos=("$@"); else
  repos=(); for d in "$APPS_DIR"/[0-9][0-9]-*/; do repos+=("$(basename "$d")"); done
fi

created=0; skipped=0
for name in "${repos[@]}"; do
  src="$APPS_DIR/$name"
  [ -d "$src" ] || { echo "✗ $name: Ordner fehlt"; continue; }
  desc="$(head -n1 "$src/.repo-description")"
  echo "→ $ORG/$name"
  if [ "$DRY_RUN" != "1" ] && gh repo view "$ORG/$name" >/dev/null 2>&1; then
    echo "  existiert schon, übersprungen"; skipped=$((skipped+1)); continue
  fi
  run gh repo create "$ORG/$name" "--$VISIBILITY" --description "$desc" --homepage "https://$ORG.github.io/$name/"
  tmp="$(mktemp -d)"
  cp -R "$src/." "$tmp/"; rm -f "$tmp/.repo-description"
  run git -C "$tmp" init -q -b main
  run git -C "$tmp" add -A
  run git -C "$tmp" -c user.name="${GIT_AUTHOR_NAME:-24times26}" -c user.email="${GIT_AUTHOR_EMAIL:-noreply@github.com}" commit -q -m "Scaffold from mng-overview: README, PROMPT, placeholder index.html"
  run git -C "$tmp" remote add origin "https://github.com/$ORG/$name.git"
  run git -C "$tmp" push -q -u origin main
  if [ "$PAGES" = "1" ]; then
    run gh api -X POST "repos/$ORG/$name/pages" -f "source[branch]=main" -f "source[path]=/" >/dev/null || echo "  Pages konnte nicht aktiviert werden (Rechte/Plan prüfen)"
  fi
  rm -rf "$tmp"; created=$((created+1))
done
if [ "$DRY_RUN" = "1" ]; then echo "Testlauf: $created würden angelegt, nichts wurde verändert."; else echo "Fertig: $created angelegt, $skipped übersprungen."; fi
