# Human Nomad Simulator: active agent entry point

Last verified against commit: `11f0859` on `checkpoint/dynamic-fission-provisional-successor-38` (2026-08-22).

This concise override is the active model-neutral entry point. The existing `AGENTS.md` and `CLAUDE.md` retain extensive checkpoint history and deep contracts, but together exceed normal agent instruction budgets and contain older freshness headers. Read them selectively when the task touches a named checkpoint, audit, or subsystem. Current code and focused audits override stale prose.

## Before editing

- Run `git status --short --branch`, `git log -1 --oneline`, and preserve all user work.
- Read `ARCHITECTURE.md`, `README.md`, `package.json`, the focused production files, and the audits that measure the behavior.
- Start implementation prompts with exactly `EASY`, `HARD`, or `EXTREME`; substantial work defaults to `HARD`.
- Identify physical truth, band knowledge/perception, causal authority, writers, readers, derived projections, and lifecycle boundaries.
- Reproduce unexpected behavior before fixing it. Define a behavioral pass gate and at least one negative/control case.

## Non-negotiable architecture

- `src/sim` stays deterministic and independent of React, DOM, store, render, and worker layers.
- `src/sim/runner/simRunner.ts` is the shared browser/worker/headless runner; `src/sim/tick/advance.ts` owns calendar advancement and seasonal phase ordering.
- The worker owns the authoritative running world. UI/store data is a snapshot or projection, not a competing simulation authority.
- Keep physical world truth separate from what a band has observed, inferred, remembered, or heard. Never introduce omniscient decisions through UI/debug/read-model data.
- Preserve seeded determinism, step-mode equivalence, season-order expectations, bounded histories/caches, and diagnostics-off parity.
- Change an authoritative causal path rather than patching a UI symptom. Do not broadly tune coefficients before establishing attribution.
- Do not declare a checkpoint complete, all audits passing, or behavior proven without listing and running the relevant commands on the current tree.

## Safety and scope

- Do not push, merge, rewrite history, deploy, or modify external systems unless explicitly requested.
- Do not discard unrelated changes or add generated artifacts/evidence dumps to source control.
- A task does not authorize adjacent roadmap work. Preserve the current checkpoint boundary and report newly discovered debt instead of silently expanding scope.
- Update architecture/context docs when ownership, lifecycle, commands, or active contracts change. Do not rewrite the historical files for a narrow code task.

## Verification ladder

Choose the smallest set that proves the change, then expand according to risk:

```bash
npm run build
npm run sim:benchmark -- --help
node scripts/<focused-audit>.mjs
git diff --check
```

`package.json` exposes additional focused demographic audits. The `scripts/` directory contains many checkpoint-specific fixtures and audit tools; inspect their options before running them. Build success alone is not causal proof.

Report PASS, FAIL, or progress honestly, including commands, relevant output, untested gates, modified files, and tree status. Do not commit or push unless the user specifically asks for it.

