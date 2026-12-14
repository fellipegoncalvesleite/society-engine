# Setup report (written 2026-11-12 ~01:07)

**Repo:** ~/Developer/sims/society-engine/society-engine (TypeScript, ~150k lines). The Rust repo ~/Developer/sims/society-engine/society-engine-rs was not touched.

**Branches**
- backup/pre-overnight-2026-11-12: your untracked files (ARCHITECTURE.md, PROJECT_STATE.md, docs/rebuild/, editor ignore files) committed in a0925e3. Nothing tracked was modified. The original branch checkpoint/dynamic-fission-provisional-successor-38 is back at 11f0859.
- overnight/2026-11-13: cut from main. Setup commit 2d0e862. Those backup files are not in this working tree; use `git show backup/pre-overnight-2026-11-12:<path>`.

**Flags (claude 2.1.316):** `claude -p ... --model opus --effort high --dangerously-skip-permissions < /dev/null`. I added `< /dev/null` to stop a stdin warning. `claude -p` prints only when a run ends, so overnight.log stays near-empty while it works. Check STATE/RUNLOG.md and `git log` for progress instead.

**Effort:** HIGH set in .claude/settings.json (modelSettings, claude-opus-5-5) and with --effort high. Your global settings had xhigh, so the project file should override it. I could not read the effective level back from the CLI, so that part is not confirmed. The --effort flag does apply to the orchestrator.

**Fable:** ENABLED via alias `fable`, which resolves to claude-fable-5-1 (NOT 5.2). `claude-fable-5-2` is unrecognized in this CLI version. /usage shows a separate weekly Fable bucket under your subscription, so it appears plan-billed. ORCHESTRATOR_PROMPT.md was updated to use `--model fable`.

**Checks:** bash -n passes, caffeinate exists, the date line gives 1794556836 (deadline about 27.8 h from setup), and the dry run replied with no permission block.

**Loop PID:** 67536 (claude child 67546). First run started 01:04.

**Stop it:** `pkill -f overnight.sh; pkill -f "claude -p"`

**Heads-up:** your 5-hour window was already about 36% used at setup, so the first window will be shorter. The orchestrator itself changed package.json and package-lock.json within the first minute, which I did not check. Review that diff in the morning.
