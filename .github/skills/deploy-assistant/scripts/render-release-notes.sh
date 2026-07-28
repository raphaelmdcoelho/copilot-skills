#!/usr/bin/env bash

set -euo pipefail

VERSION="${1:-}"
ENTRY_FILE="${2:-}"
OUTPUT_FILE="${3:-/tmp/release-notes-entry.md}"
DATE="${DATE:-$(date +%Y-%m-%d)}"

if [[ -z "$VERSION" || -z "$ENTRY_FILE" ]]; then
  echo "Usage: $0 <VERSION> <ENTRY_FILE> [OUTPUT_FILE]" >&2
  exit 1
fi

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
TEMPLATE_FILE="$SCRIPT_DIR/../resources/release-notes-template.md"

if [[ ! -f "$TEMPLATE_FILE" ]]; then
  echo "Template file not found: $TEMPLATE_FILE" >&2
  exit 1
fi

if [[ ! -f "$ENTRY_FILE" ]]; then
  echo "Entry file not found: $ENTRY_FILE" >&2
  exit 1
fi

awk -v version="$VERSION" -v date="$DATE" '
function emit(section,    i, count) {
  count = section_count[section]
  if (count == 0) {
    print "- None."
    return
  }

  for (i = 1; i <= count; i++) {
    print section_lines[section, i]
  }
}

FNR == NR {
  sub(/^\357\273\277/, "")
  sub(/\r$/, "")

  if ($0 ~ /^###[[:space:]]+Breaking changes$/) { section = "breaking"; next }
  if ($0 ~ /^###[[:space:]]+New features$/) { section = "feat"; next }
  if ($0 ~ /^###[[:space:]]+Bug fixes$/) { section = "fix"; next }
  if ($0 ~ /^###[[:space:]]+Documentation$/) { section = "docs"; next }
  if ($0 ~ /^###[[:space:]]+Maintenance$/) { section = "maintenance"; next }
  if ($0 ~ /^###[[:space:]]+Tests$/) { section = "test"; next }

  if ($0 ~ /^-/ || $0 ~ /^[[:space:]]*$/) {
    if ($0 ~ /^-/) {
      section_lines[section, ++section_count[section]] = $0
    }
    next
  }

  section_lines[section, ++section_count[section]] = "- " $0
  next
}

{
  sub(/^\357\273\277/, "")
  sub(/\r$/, "")

  gsub(/{{version}}/, version)
  gsub(/{{date}}/, date)

  if ($0 ~ /^{{#breaking}}$/) { emit("breaking"); skipping = 1; next }
  if ($0 ~ /^{{#feat}}$/) { emit("feat"); skipping = 1; next }
  if ($0 ~ /^{{#fix}}$/) { emit("fix"); skipping = 1; next }
  if ($0 ~ /^{{#docs}}$/) { emit("docs"); skipping = 1; next }
  if ($0 ~ /^{{#chore}}{{#test}}$/) { emit("maintenance"); skipping = 1; next }

  if ($0 ~ /^{{\/breaking}}$/) { skipping = 0; next }
  if ($0 ~ /^{{\/feat}}$/) { skipping = 0; next }
  if ($0 ~ /^{{\/fix}}$/) { skipping = 0; next }
  if ($0 ~ /^{{\/docs}}$/) { skipping = 0; next }
  if ($0 ~ /^{{\/chore}}{{\/test}}$/) { skipping = 0; next }

  if (skipping) {
    next
  }

  print
}
' "$ENTRY_FILE" "$TEMPLATE_FILE" > "$OUTPUT_FILE"

echo "$OUTPUT_FILE"
