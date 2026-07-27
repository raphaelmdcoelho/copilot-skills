# Changelog Generator Skill

## description
A skill that reads git commits from a version range, classifies them by Conventional Commits type (feat, fix, chore, docs, test, breaking), generates a CHANGELOG.md entry using a Markdown template, calculates the next SemVer version automatically, and optionally creates a GitHub release draft.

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

### Step 4 - Write changelog entry
Use `resources/changelog-template.md` as the template.
Fill in: version, date (today), and the grouped commit list per section.
Prepend the new entry to `CHANGELOG.md` (do not overwrite existing entries).

### Step 5 - Create release (optional)
If the user confirms, run `scripts/create-release.sh` passing the version and the generated changelog entry.
The script creates a git tag and opens a GitHub release draft via `gh` CLI.

## resources
- `resources/changelog-template.md`

## scripts
- `scripts/parse-commits.sh`
- `scripts/bump-version.sh`
- `scripts/create-release.sh`