#!/usr/bin/env bash

set -euo pipefail

CURRENT_VERSION="$(node -p "require('./package.json').version")"
IFS='.' read -r MAJOR MINOR PATCH <<< "$CURRENT_VERSION"

COMMITS="$(cat)"

if echo "$COMMITS" | grep -qi "BREAKING CHANGE"; then
  MAJOR=$((MAJOR + 1))
  MINOR=0
  PATCH=0
elif echo "$COMMITS" | grep -qiE '^feat:'; then
  MINOR=$((MINOR + 1))
  PATCH=0
else
  PATCH=$((PATCH + 1))
fi

echo "${MAJOR}.${MINOR}.${PATCH}"