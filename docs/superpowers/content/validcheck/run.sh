#!/bin/sh
# run.sh <repoRoot> [module]: wire into ./copy, then validator, lint findings, node tests.
S=$(cd "$(dirname "$0")" && pwd); M=${2:-perf.kpis}
node "$S/wire.mjs" "$1" "$M" "$S/copy" && cd "$S/copy" || exit 1
node src/content/courses/validate.js 2>&1 | sed -n '/problems in total/,$p;/validate: all/p;/bank warning/p'
node scripts/lintquestions.js --list | grep "^$M"
node --test tests/*.test.js > "$S/test.log" 2>&1; grep -E "^# (pass|fail)|^not ok" "$S/test.log"
