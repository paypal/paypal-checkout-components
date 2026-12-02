#!/bin/sh

set -e

# Releases a patch version to the `latest` dist-tag from the default branch.
# Feature-branch prereleases use the "publish alpha to npm" workflow
# (.github/workflows/publish-alpha.yml).

current_branch=$(git rev-parse --abbrev-ref HEAD)
default_branch=$(git remote show origin | sed -n '/HEAD branch/s/.*: //p')

if [ "$current_branch" != "$default_branch" ]; then
  echo "Releases must run from $default_branch (alpha: use publish-alpha.yml)"
  exit 1
fi

npm version patch

# Expose the new version to later workflow jobs.
if [ -n "$GITHUB_OUTPUT" ]; then
  echo "version=$(node -p "require('./package.json').version")" >> "$GITHUB_OUTPUT"
fi
