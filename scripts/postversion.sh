#!/bin/sh

set -e

# Push the release commit and its tag in one atomic call, so either both land
# or neither does. A commit on main without its tag would make "Re-run failed
# jobs" bump the version again. Publishing to npm happens in a separate
# workflow job (see .github/workflows/publish.yml).
version=$(node -p "require('./package.json').version")
git push --atomic origin HEAD "v$version"
