#!/usr/bin/env bash
# Commit the data files that this run wrote, on top of the newest version of the branch.
#   save-data.sh "commit message" path [path...]      (a path may be a file or a folder; missing paths are skipped)
# These files are written only by this job, so when someone else pushed in the meantime our copies are simply put
# on top of their version. A rebase would stop on a conflict instead, and the fresh data would be lost.
set -euo pipefail
msg="$1"; shift
branch="${GITHUB_REF_NAME:-main}"
git config user.name "github-actions[bot]"
git config user.email "41898283+github-actions[bot]@users.noreply.github.com"

for p in "$@"; do if [ -e "$p" ]; then git add -- "$p"; fi; done
mapfile -d '' -t files < <(git diff --cached --name-only --diff-filter=AM -z)
if [ "${#files[@]}" -eq 0 ]; then echo "no change"; exit 0; fi

keep="$(mktemp -d)"
cp --parents -- "${files[@]}" "$keep"
for try in 1 2 3 4 5; do
  if git fetch --quiet --depth=1 origin "$branch"; then
    git reset --quiet --hard FETCH_HEAD
    cp -r "$keep/." .
    git add -- "${files[@]}"
    if git diff --cached --quiet; then echo "no change"; exit 0; fi
    git commit --quiet -m "$msg"
    if git push --quiet origin "HEAD:refs/heads/$branch"; then echo "saved: ${files[*]}"; exit 0; fi
  fi
  echo "try $try: the branch moved or GitHub did not answer; trying again"
  sleep $((try * 3))
done
echo "::error::could not save the refreshed data after 5 tries"
exit 1
