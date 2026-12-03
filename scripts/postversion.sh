#!/bin/sh

set -e

# Push the release commit and tag. Publishing to npm happens in a separate
# workflow job (see .github/workflows/publish.yml).
git push
git push --tags
