---
name: deploy-assistant
description: A skill that reads git commits from a version range, classifies them by Conventional Commits type (feat, fix, chore, docs, test, breaking), generates a RELEASE_NOTES.md entry using a Markdown template, calculates the next SemVer version automatically, and optionally creates a GitHub release draft.
---

## steps

### Step 1 - Parse commits
Run `scripts/parse-commits.sh` passing `$FROM_TAG` and `$TO_TAG` (default HEAD).
The script outputs one line per commit: `"<type>: <message>"`.
Capture the output.

### Step 2 - Classify and group
Group commits by type:
- feat -> "New features"
- fix -> "Bug fixes"
- docs -> "Documentation"
- test -> "Tests"
- chore -> "Maintenance"
- BREAKING CHANGE in body -> "Breaking changes" (top priority section)

### Step 3 - Calculate next version
Run `scripts/bump-version.sh` passing the commit list.
Rules: any breaking change -> major bump; any feat -> minor bump; only fix/chore/docs/test -> patch bump.
Output: the new version string (e.g. `"1.2.0"`).

### Step 4 - Write a release notes entry
Prepare a file with the commits already grouped into friendly sections.
Run `scripts/render-release-notes.sh` passing the version and the grouped entry file to render the final Markdown entry into `/tmp/release-notes-entry.md`.
Prepend the rendered entry to `RELEASE_NOTES.md` (do not overwrite existing entries).
Add the icon "release-notes-icon.png" file to the left-up position of the document.
Add the "mega-brain-company.png" logo to the right-up position of the document.

### Step 5 - Create release (optional)
If the user confirms, run `scripts/create-release.sh` passing the version and the generated changelog entry.
The script creates a git tag and opens a GitHub release draft via `gh` CLI.

## resources
- `resources/RELEASE_NOTES.md`

## scripts
- `scripts/parse-commits.sh`
- `scripts/bump-version.sh`
- `scripts/create-release.sh`
- `scripts/render-release-notes.sh`