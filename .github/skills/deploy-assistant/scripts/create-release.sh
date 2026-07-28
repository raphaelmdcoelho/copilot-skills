#!/usr/bin/env bash

set -euo pipefail

VERSION="${1:-}"
CHANGELOG_ENTRY="${2:-}"

if [[ -z "$VERSION" || -z "$CHANGELOG_ENTRY" ]]; then
  echo "Usage: $0 <VERSION> <CHANGELOG_ENTRY_FILE>" >&2
  exit 1
fi

git tag -a "v$VERSION" -m "Release v$VERSION"
gh release create "v$VERSION" --title "v$VERSION" --notes-file "$CHANGELOG_ENTRY" --draft