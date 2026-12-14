#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$(readlink -f "${BASH_SOURCE[0]}")")/.."

npm version patch --no-git-tag-version --workspaces --include-workspace-root --loglevel=error >/dev/null

echo "Bumped all packages to $(node -p 'require("./package.json").version')"
