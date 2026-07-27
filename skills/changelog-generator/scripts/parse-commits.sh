#!/usr/bin/env bash

set -euo pipefail

FROM_TAG="${1:-}"
TO_TAG="${2:-HEAD}"

if [[ -z "$FROM_TAG" ]]; then
  if git describe --tags --abbrev=0 >/dev/null 2>&1; then
    FROM_TAG="$(git describe --tags --abbrev=0)"
  else
    FROM_TAG="$(git rev-list --max-parents=0 HEAD)"
  fi
fi

git log "$FROM_TAG..$TO_TAG" --pretty=format:"%s" --no-merges