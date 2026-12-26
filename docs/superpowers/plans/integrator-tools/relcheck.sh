#!/bin/bash
# relcheck.sh <version>: all checks on the frozen copy next-<v>-run
v=$1; S=/tmp/claude-0/-home-user-words-and-improvising/de95cd30-5a1c-53de-8618-a52c37ead79e/scratchpad; B=/tmp/claude-0/s/442179695426/scratchpad
cd /home/user/words-and-improvising/.claude/worktrees/next-$v-run || exit 1
nice npm test > $S/npm$v.log 2>&1; grep -E "^(not ok|# pass|# fail)" $S/npm$v.log
nice node src/content/courses/validate.js | tail -1; nice node scripts/lintquestions.js | grep total; node scripts/shell.mjs --check | tail -1; node scripts/csp.mjs --check | tail -1; bash scripts/shellcheck.sh | tail -1
for s in look account chart back micro framed voice swupdate sync csp smoke; do bash $B/browser-slot.sh nice node e2e/$s.mjs > $S/$s$v.log 2>&1; echo "$s $?"; done
grep -cE "^ok" $S/smoke$v.log; echo ALLDONE
