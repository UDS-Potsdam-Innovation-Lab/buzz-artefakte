#!/usr/bin/env bash
# Publishes plugin bundles for the Buzz mobile app to the `mobile-plugins`
# branch, which the app reads from raw.githubusercontent.com.
#
#   mobile/publish.sh <id>=<dist-dir>[@minHost] ...
#
# Example: mobile/publish.sh uds.tickets=tickets/dist uds.slides=../buzz-artefakte-slides/slides/dist@2
# Plugins not named keep their published version. The repository is public:
# the script runs gitleaks before it pushes.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
repo="$(git -C "$here" rev-parse --show-toplevel)"
work="$(mktemp -d)"
trap 'git -C "$repo" worktree remove --force "$work" >/dev/null 2>&1 || true; rm -rf "$work"' EXIT

(cd "$here" && [ -d node_modules ] || npm ci --silent || npm install --silent)
git -C "$repo" fetch -q origin
if git -C "$repo" ls-remote --exit-code --heads origin mobile-plugins >/dev/null; then
  git -C "$repo" worktree add -q --detach "$work" origin/mobile-plugins
else
  git -C "$repo" worktree add -q --detach "$work"
  git -C "$work" checkout -q --orphan mobile-plugins-new
  git -C "$work" rm -rqf .
fi
specs=()
for spec in "$@"; do
  id="${spec%%=*}"; rest="${spec#*=}"; dist="${rest%@*}"
  [ "$rest" != "$dist" ] && min="@${rest##*@}" || min=""
  specs+=("$id=$(cd "$dist" && pwd)$min")
done
node "$here/publish.mjs" "$work" "${specs[@]}"
git -C "$work" add -A
if git -C "$work" diff --cached --quiet; then echo "Nichts Neues."; exit 0; fi
git -C "$work" commit -q -m "mobile-plugins: $*"
mise x gitleaks@8.30.1 -- gitleaks git "$work" --log-opts="-1" --no-banner --config "$here/gitleaks.toml"
git -C "$work" push -q origin HEAD:refs/heads/mobile-plugins
echo "Veröffentlicht: https://raw.githubusercontent.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte/mobile-plugins/index.json"
