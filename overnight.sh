#!/bin/bash
# Overnight relaunch loop for the Society Engine orchestrator.
# Run from the repo root: ./overnight.sh
# Relaunches the orchestrator whenever a run ends (usage limit, crash, or finished window)
# and stops at the deadline. The orchestrator resumes from the STATE/ files each run.

cd "$(dirname "$0")" || exit 1

PROMPT_FILE="ORCHESTRATOR_PROMPT.md"
DEADLINE=$(date -j -f "%Y-%m-%d %H:%M" "2026-11-13 05:00" +%s)  # macOS date syntax
RETRY_SLEEP=600  # 10 min between attempts while waiting for the window to reopen
LOG="STATE/overnight.log"

mkdir -p STATE
caffeinate -dimsu -w $$ &  # keep the Mac awake while this script runs

while [ "$(date +%s)" -lt "$DEADLINE" ]; do
  echo "=== run start $(date) ===" | tee -a "$LOG"
  claude -p "$(cat "$PROMPT_FILE")" \
    --model opus \
    --effort high \
    --dangerously-skip-permissions \
    < /dev/null 2>&1 | tee -a "$LOG"
  echo "=== run end $(date), exit ${PIPESTATUS[0]} ===" | tee -a "$LOG"
  [ "$(date +%s)" -ge "$DEADLINE" ] && break
  echo "sleeping ${RETRY_SLEEP}s before relaunch" | tee -a "$LOG"
  sleep "$RETRY_SLEEP"
done

echo "=== deadline reached $(date) ===" | tee -a "$LOG"
