FABLE: ENABLED, model id = fable (alias; resolves to claude-fable-5-1 in Claude Code 2.1.316). `claude-fable-5-2` is NOT recognized by this CLI. Billing: /usage shows a separate "Current week (Fable)" bucket under the subscription, so it draws from the plan, not extra paid credits (could not see a billing page; judged from /usage).

# Decisions
- Setup: ran in ~/Developer/sims/society-engine/society-engine (the TypeScript repo, 150k lines). society-engine-rs (Rust) is a different repo, untouched.
- Setup: only untracked files existed; committed them to backup/pre-overnight-2026-11-12. overnight/2026-11-13 was cut from main, so those files (ARCHITECTURE.md, PROJECT_STATE.md, docs/rebuild/) are NOT in the working tree; read them with `git show backup/pre-overnight-2026-11-12:<path>` if useful.
- Setup: effort HIGH via project .claude/settings.json modelSettings plus --effort high in overnight.sh.
- W1 01:10: The prior architect package (backup branch PROJECT_STATE.md / docs/rebuild, R7) recommends a full REBUILD in Rust with egui. Not doing that tonight: zero code exists, it cannot become showable by Fri 05:00. Overnight work stays in the TypeScript engine on overnight/2026-11-13; the rebuild docs are used only as design input (what's missing, what's impressive).
- W1 01:10: overnight/2026-11-13 is based on local main (e74e7e8), not origin/main (dcab2fb, a README rewrite). Kept as setup chose it; no merge from origin.
