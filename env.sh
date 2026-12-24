# Sets up a terminal for the looprails. `nix develop` runs it for you; without
# nix, run it once in every terminal, from this folder:  . ./env.sh
# Plain POSIX sh, so any shell can source it.
PR_REVIEW_ROOT=${PR_REVIEW_ROOT:-$PWD}
if [ -f "$PR_REVIEW_ROOT/env.sh" ]; then
  export PR_REVIEW_ROOT
  LOOPRAIL_RUN_DIR="$PR_REVIEW_ROOT/runs"; export LOOPRAIL_RUN_DIR
  LOOPRAIL_TELEMETRY=off; export LOOPRAIL_TELEMETRY
  # .env comes last, so it can change anything above. See .env.example.
  if [ -f "$PR_REVIEW_ROOT/.env" ]; then
    set -a
    . "$PR_REVIEW_ROOT/.env"
    set +a
  fi
else
  echo "env.sh: run it from the project folder: . ./env.sh" >&2
  unset PR_REVIEW_ROOT
fi
