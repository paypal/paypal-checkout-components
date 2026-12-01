#!/bin/sh

set -e

# Push the release commit and tag. Publishing to npm happens in a separate
# workflow job (see .github/workflows/publish.yml).
# Alpha releases use --no-git-tag-version, so there is nothing to push.
if [ "$tag" != 'latest' ]; then
  exit 0
fi

git push
git push --tags
