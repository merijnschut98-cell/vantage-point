# usage: live.sh <sha> <version>
sha=$1; C=vantage-point-v$2
for i in $(seq 1 130); do r=$(gh api repos/merijnschut98-cell/vantage-point/commits/$sha/check-runs --jq '.check_runs[] | "\(.name) \(.status) \(.conclusion)"'); [ -n "$r" ] && ! echo "$r" | grep -qE "queued|in_progress" && [ $i -gt 3 ] && break; sleep 30; done; echo "$r"
for i in $(seq 40); do curl -s "https://www.vantagepoint-academy.nl/sw.js?$i" | grep -q "$C" && { echo "live $C"; exit 0; }; sleep 15; done; echo "NOT live $C"; exit 1
