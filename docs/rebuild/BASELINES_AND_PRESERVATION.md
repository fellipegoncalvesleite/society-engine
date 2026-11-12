# Baselines, instructions and preservation

Audit date: 2026-10-07 (America/Sao_Paulo). Documentation owner: `/Users/fellipegoncalvesleite/society-engine`. Only new `PROJECT_STATE.md` and Markdown under `docs/rebuild/` belong to this assignment. The root checkout remains historical code; owning the plan does not make it the latest accepted simulator. All reference/protected trees are read-only.

## Verified repository identity and remote

- Git remote: `origin`, `https://github.com/fellipegoncalvesleite/society-engine.git`.
- Root branch: `checkpoint/dynamic-fission-provisional-successor-38`; full HEAD `11f085930462f981fcca45faf37b67d961196adb`; subject `chore: freeze roadmap item 4`.
- Fresh `git ls-remote --symref origin HEAD refs/heads/main refs/heads/fix/diag1-human-support` returned remote default `main` and `dcab2fb80f56d1da3ec62b439679e28c505807de` for HEAD/main; DIAG remote branch `585244d88bd0425fdf4f6652c3ce19b4c535cf26`. This was a live read, not a cached-ref assumption.
- Cached remote refs observed separately (below). No fetch, checkout, branch creation, pruning, reset, stash, stage, commit, push or merge was performed.

```text
refs/remotes/origin/fix/diag1-human-support 585244d88bd0425fdf4f6652c3ce19b4c535cf26
refs/remotes/origin/main dcab2fb80f56d1da3ec62b439679e28c505807de
```

Root status initially showed its cached upstream as `[gone]`; this is a local tracking status, not proof about every branch on the live remote. Live main being newer does not supersede a scoped accepted research baseline.

## Accepted, candidate and protected evidence

| Role | Revision / authority | What it means |
|---|---|---|
| R historical root / planning owner | `11f085930462f981fcca45faf37b67d961196adb` | Frozen Item4-era runtime, no tracked source edits initially; existing untracked guidance preserved |
| A accepted DIAG production | `80bb005f6bf9856720ac07d3acbae9e4a57c677f` | Bounded Phase2 coverage/recovery correction accepted; not scientific validation |
| A review/publication | `fd8ef2674ad193e61535688b1edeb20d0841596d`; acceptance `96126be8484b23725fc9977c0527c9e8178feb3a` | Explicit SUPERVISING_ACCEPTANCE record inspected |
| C newer published DIAG | `585244d88bd0425fdf4f6652c3ce19b4c535cf26` | Phase3 `cc82307e749666df3d984739b6e642ef0fa5d350` and later presentation corrections; final acceptance not found in inspected records |
| WIP-C | modified `src/sim/agents/spawn.ts`; untracked `scripts/spawnStartupLocalSearchAudit.mjs` | Unaccepted local optimization; excluded from committed-C claims and untouched |
| T Task12 family | listed individually below, including `809f7ed8f8582f4a6d9b6754bf216f47a6e39fc4` with compiler WIP | Parked/incomplete physical candidate; no adoption/resumption |

The [audit](REPOSITORY_AUDIT.md) gives exact source attribution and changed files A→C. The earlier memory entry that Phase3 was unstarted was superseded by current Git/doc inspection: it is now implemented candidate work, with acceptance still pending. Memory was a discovery lead, not current authority.

## Applicable instructions and coverage

No ancestor AGENTS/CLAUDE files were found in the checked `/Users`, user home, Documents, Codex and current chat ancestors. Root `AGENTS.override.md` was read fully: it explicitly supersedes historical entrypoint freshness and permits selective deep-contract reading. Root `ARCHITECTURE.md`, `README.md`, `package.json` were read. Large `AGENTS.md`/`CLAUDE.md` were indexed and selectively inspected; truncated initial output is not counted as exhaustive reading. DIAG has no override; current-status blocks and affected sections of its own instructions were inspected. No relevant nested guidance was found in source/docs inventory. [Coverage table](REPOSITORY_AUDIT.md) names the exact documents and limits.

Current user request authorizes scoped planning docs and supersedes attached historical fixed-order/two-file/aggregate-owner procedures for future design. It does not authorize source fixes, protected task resumption or historical review acceptance. No existing current-architecture document was rewritten as future implementation.

## Registered worktree inventory

44 registrations; 38 paths present and six already marked prunable/missing. No cleanup was performed. Full SHAs are retained to disambiguate similarly named candidates. Initial status is summarized; dirty paths are expanded below.

| Path | Branch / detached | Full HEAD | Initial state |
|---|---|---|---|
| `/Users/fellipegoncalvesleite/society-engine` | `refs/heads/checkpoint/dynamic-fission-provisional-successor-38` | `11f085930462f981fcca45faf37b67d961196adb` | dirty/untracked; protected |
| `/private/tmp/claude-501/-Users-fellipegoncalvesleite/c5857a1d-cf1b-471e-8dd5-2a34b180fdb2/scratchpad/se-main` | `refs/heads/polish/main-refresh` | `dcab2fb80f56d1da3ec62b439679e28c505807de` | missing/prunable; not accessed |
| `/private/tmp/society-engine-item4-finalcert` | `detached` | `717ffd908c6e0f993670e2343d0b91bca74b383c` | missing/prunable; not accessed |
| `/private/tmp/society-engine-item4-precert` | `detached` | `b661d41393ec95e0d119d9e0c9855382e3b0fb7e` | missing/prunable; not accessed |
| `/private/tmp/society-engine-task11-red` | `detached` | `f392b46bb91baf910b42f42b31780e01756ac575` | missing/prunable; not accessed |
| `/private/tmp/society-engine-task5-base` | `detached` | `1cc6e08bcd2c7be5878d73e2dbcea4a637fcd2ee` | missing/prunable; not accessed |
| `/private/tmp/society-task8-final-review-f609a76` | `detached` | `f609a76b4f16cd571e4ef3ff3ea6d91df3cf6f77` | missing/prunable; not accessed |
| `/Users/fellipegoncalvesleite/.worktrees/society-engine-item5-adaptation-authority-pass1` | `refs/heads/checkpoint/item5-adaptation-authority-pass1` | `31ced032d901e81d9d6ce56aedd997c31df1d258` | clean |
| `/Users/fellipegoncalvesleite/.worktrees/society-engine-item5-invention-diversity-pass4` | `refs/heads/checkpoint/item5-invention-diversity-pass4` | `cdfc7c7fe84f16bd79275ccf9b0d0c352a521cef` | clean |
| `/Users/fellipegoncalvesleite/.worktrees/society-engine-item5-physical-effect-provenance-pass2` | `refs/heads/checkpoint/item5-physical-effect-provenance-pass2` | `31363c4f8e19e1c4f536338ecd0ef59e3fa7082f` | clean |
| `/Users/fellipegoncalvesleite/.worktrees/society-engine-item5-projection-inheritance-pass3` | `refs/heads/checkpoint/item5-projection-inheritance-pass3` | `e290a0a039b1e75dd949d646860f1b867ee1c9ce` | clean |
| `/Users/fellipegoncalvesleite/.worktrees/society-engine-scale1-spatial-foundation` | `refs/heads/checkpoint/scale1-spatial-foundation` | `30e1440c237c0f09bb1403687b8da9899fbfd41b` | clean |
| `/Users/fellipegoncalvesleite/.worktrees/society-engine-scale1-task5-perception` | `refs/heads/checkpoint/scale1-task5-perception` | `59b6af9929e0651d495e67b0cde04bc986c2d710` | clean |
| `/Users/fellipegoncalvesleite/.worktrees/society-engine-scale1-task7-static-closure` | `refs/heads/checkpoint/scale1-task7-static-closure` | `f2c4252b8fc70e4f79beb9f24b57f48902f76672` | clean |
| `/Users/fellipegoncalvesleite/.worktrees/society-engine-scale1-task8-cross-resolution` | `refs/heads/checkpoint/scale1-task8-cross-resolution-certification` | `751fe5328c29dde16fdc76b52278c2f4ab33785e` | clean |
| `/Users/fellipegoncalvesleite/.worktrees/society-engine-world-m0-canonical-architecture` | `refs/heads/design/world-m0-canonical-architecture` | `5c69d3147c8d00a6130f6fe4329dde1ead3e9de6` | clean |
| `/Users/fellipegoncalvesleite/.worktrees/society-engine-world-m0-m01-authority-identity` | `refs/heads/candidate/world-m0-m01-authority-identity` | `43c4c45615d375da6d25cf92ef328458ddcad347` | clean |
| `/Users/fellipegoncalvesleite/.worktrees/society-engine-world-m0-m01-integration-freeze` | `refs/heads/checkpoint/world-m0-foundation` | `73cc38b916e236339897c59686638efafd569b6e` | clean |
| `/Users/fellipegoncalvesleite/.worktrees/society-engine-world-m0-m01-runtime-cert-43c4c456` | `detached` | `43c4c45615d375da6d25cf92ef328458ddcad347` | clean |
| `/Users/fellipegoncalvesleite/.worktrees/society-engine-world-m0-m02-plan` | `refs/heads/chatgpt/plan/world-m0-m02` | `ce0545f671129c0f1409bb04f20a747bbd58f3fa` | clean |
| `/Users/fellipegoncalvesleite/.worktrees/society-engine-world-m0-m02-task10-crossings` | `refs/heads/candidate/world-m0-m02-task10-crossings` | `64337ddcac76317daf19470b3d0cddb23abcc8c6` | clean |
| `/Users/fellipegoncalvesleite/.worktrees/society-engine-world-m0-m02-task9-task10` | `refs/heads/integration/world-m0-m02-task9-task10` | `5b72fd8f127efbda3ba30bc0611524962753b602` | clean |
| `/Users/fellipegoncalvesleite/.worktrees/society-engine-world-m0-m02-terrain-hydrography` | `refs/heads/candidate/world-m0-m02-terrain-hydrography` | `5fd9b54a95f4046613ec57ac7bc9ac70e9ea783a` | clean |
| `/Users/fellipegoncalvesleite/.worktrees/society-engine/item4-natural-physical-cutover` | `refs/heads/item4/natural-physical-cutover` | `bc397de96efb319c4cbc2363da0caff44fa11fbb` | clean |
| `/Users/fellipegoncalvesleite/.worktrees/society-engine/world-m0-m01-alignment` | `refs/heads/chatgpt/plan/world-m0-m01` | `9d24edcf3ac334b6d09c4634b032ee4bb2e0e306` | clean |
| `/Users/fellipegoncalvesleite/Documents/Codex/2026-09-04/files-pasted-by-the-user-society-2/work/task10` | `refs/heads/fix/world-m0-m02-task10-finite-boundary` | `b150f186e6c135053c149d6eb26c3077366417c4` | clean |
| `/Users/fellipegoncalvesleite/Documents/Codex/2026-09-04/files-pasted-by-the-user-society-2/work/task12` | `refs/heads/candidate/world-m0-m02-task12-final-integration` | `9e68cf0e9c9dbf8e51f03243ed11b54130d01a6e` | dirty/untracked; protected |
| `/Users/fellipegoncalvesleite/Documents/Codex/2026-09-30/new-chat/work/diag1-human-support` | `refs/heads/fix/diag1-human-support` | `585244d88bd0425fdf4f6652c3ce19b4c535cf26` | dirty/untracked; protected |
| `/Users/fellipegoncalvesleite/society-engine-task6` | `refs/heads/checkpoint/scale1-task6-spatial-social` | `5e78b4b6f0c32f7b54bdffbea9dfb5be03f0ae49` | dirty/untracked; protected |
| `/Users/fellipegoncalvesleite/society-engine/artifacts/worktrees/society-engine-world-m0-m02-basin-floorpoint-v3` | `refs/heads/fix/world-m0-m02-basin-floorpoint-v3` | `04a7f16cd0d2e267e9a4bdba582810b95da9b97f` | clean |
| `/Users/fellipegoncalvesleite/society-engine/artifacts/worktrees/society-engine-world-m0-m02-boundary-entry-v2` | `refs/heads/fix/world-m0-m02-task8-boundary-threshold-entry-v2` | `c282ffbc2a5791a67d870b14d3a9de4f3d9dcd37` | clean |
| `/Users/fellipegoncalvesleite/society-engine/artifacts/worktrees/society-engine-world-m0-m02-closed-terminal-v2` | `refs/heads/fix/world-m0-m02-task8-closed-terminal-accounting-v2` | `818b283561152ffc98c1b8bd8b3cce18d7b4bcfe` | clean |
| `/Users/fellipegoncalvesleite/society-engine/artifacts/worktrees/society-engine-world-m0-m02-task10-bank-radius` | `refs/heads/fix/world-m0-m02-task10-bank-radius` | `da3f44f4c2c05f734a0acc5bf83ee365a436490f` | clean |
| `/Users/fellipegoncalvesleite/society-engine/artifacts/worktrees/society-engine-world-m0-m02-task10-crossing-direction` | `refs/heads/fix/world-m0-m02-task10-crossing-direction` | `b6e63a9eecf1aa605a48559889b1592b4b542a7d` | clean |
| `/Users/fellipegoncalvesleite/society-engine/artifacts/worktrees/society-engine-world-m0-m02-task11-strategic` | `refs/heads/candidate/world-m0-m02-task11-strategic` | `26247ba2fb4b40ff9f6c0b73d9d481cd49624957` | clean |
| `/Users/fellipegoncalvesleite/society-engine/artifacts/worktrees/society-engine-world-m0-m02-task12-after-task8` | `refs/heads/integration/world-m0-m02-task12-after-task8` | `50e5e9d61887a77c9494ba88b077eddb8845e176` | clean |
| `/Users/fellipegoncalvesleite/society-engine/artifacts/worktrees/society-engine-world-m0-m02-task12-compiler` | `refs/heads/candidate/world-m0-m02-task12-compiler` | `4752f0fbe5cadec1e28e523bb4da84e445b969ad` | clean |
| `/Users/fellipegoncalvesleite/society-engine/artifacts/worktrees/society-engine-world-m0-m02-task12-compiler-v2` | `refs/heads/candidate/world-m0-m02-task12-compiler-v2` | `271b3e6523cf8f1f68c9102c8cc5e0a610218f56` | clean |
| `/Users/fellipegoncalvesleite/society-engine/artifacts/worktrees/society-engine-world-m0-m02-task12-compiler-v3` | `refs/heads/candidate/world-m0-m02-task12-compiler-v3` | `d01668ecc32555428f39acd47c562dcb83b393a3` | clean |
| `/Users/fellipegoncalvesleite/society-engine/artifacts/worktrees/society-engine-world-m0-m02-task12-v2` | `refs/heads/integration/world-m0-m02-task12-v2` | `96f0fada337779480d108fcd2ba3bd59c35c3c20` | dirty/untracked; protected |
| `/Users/fellipegoncalvesleite/society-engine/artifacts/worktrees/society-engine-world-m0-m02-task12-v2-after-boundary-entry` | `refs/heads/integration/world-m0-m02-task12-v2-after-boundary-entry` | `809f7ed8f8582f4a6d9b6754bf216f47a6e39fc4` | dirty/untracked; protected |
| `/Users/fellipegoncalvesleite/society-engine/artifacts/worktrees/society-engine-world-m0-m02-task6-protected-routing` | `refs/heads/fix/world-m0-m02-task6-protected-routing` | `db6be8e85d1875d14e2592345f3e2f0650a86d19` | clean |
| `/Users/fellipegoncalvesleite/society-engine/artifacts/worktrees/society-engine-world-m0-m02-task8-area-conservation` | `refs/heads/fix/world-m0-m02-task8-area-conservation` | `9fa2ac2d11b861b5b9314cc7af3453f7164a2213` | clean |
| `/Users/fellipegoncalvesleite/society-engine/artifacts/worktrees/society-engine-world-m0-m02-task9-exorheic-downstream-basin` | `refs/heads/fix/world-m0-m02-task9-exorheic-downstream-basin` | `5b5febfa2e7e9d8558b9acd7242f523482e16761` | clean |

## Initial dirty/untracked files

These existed before planning and are outside the permitted write set. Paths beginning `.DS_Store`/editor configuration are preserved, not cleaned. Ignored dependency caches/generated assets were not audited exhaustively.

### `/Users/fellipegoncalvesleite/society-engine`

```text
?? .DS_Store
?? .continueignore
?? .cursor/rules/00-repository-map.mdc
?? .cursorindexingignore
?? AGENTS.override.md
?? ARCHITECTURE.md
?? docs/.DS_Store
?? src/.DS_Store
```

### `/Users/fellipegoncalvesleite/Documents/Codex/2026-09-04/files-pasted-by-the-user-society-2/work/task12`

```text
?? node_modules
```

### `/Users/fellipegoncalvesleite/Documents/Codex/2026-09-30/new-chat/work/diag1-human-support`

```text
 M src/sim/agents/spawn.ts
?? scripts/spawnStartupLocalSearchAudit.mjs
```

### `/Users/fellipegoncalvesleite/society-engine-task6`

```text
?? .DS_Store
?? docs/.DS_Store
?? src/.DS_Store
```

### `/Users/fellipegoncalvesleite/society-engine/artifacts/worktrees/society-engine-world-m0-m02-task12-v2`

```text
 M scripts/worldM0M02CompilerAudit.mjs
 M src/sim/world/physical/compileTerrainHydro.ts
 M src/sim/world/physical/terrainHydroValidate.ts
```

### `/Users/fellipegoncalvesleite/society-engine/artifacts/worktrees/society-engine-world-m0-m02-task12-v2-after-boundary-entry`

```text
 M scripts/worldM0M02CompilerAudit.mjs
 M src/sim/world/physical/compileTerrainHydro.ts
 M src/sim/world/physical/terrainHydroValidate.ts
```

## Preservation method and limits

Before edits, a scratch manifest captured full SHA-256 content for Git-tracked regular files and all then-listed dirty/untracked regular files across the38 present worktrees, plus HEAD/branch/status and registrations. Location: `/Users/fellipegoncalvesleite/Documents/Codex/2026-10-07/files-mentioned-by-the-user-society/work/preservation-before.json`. This large evidence dump is not added to the repository. It does not claim byte-auditing ignored caches, every generated artifact, permissions/timestamps, or directory-symlink targets. No source-mutating audit was run.

Final preservation results and documentation checks are recorded in [review and change log](REVIEW_AND_CHANGELOG.md). Hash comparison protects existing bytes; it does not prove simulator correctness. New documentation remains unstaged/uncommitted.

## Revision 2 documentation custody

The historical baseline inventory above is retained. The user subsequently authorized a planning correction: active anonymous background population, selective individual detail and history, plus reconsidered language/scale. R2 revises the 15 existing canonical Markdown files and adds only `docs/rebuild/POPULATION_AND_HISTORY.md`. The owner HEAD remains the recorded `11f085930462f981fcca45faf37b67d961196adb`; this is not a new source baseline or acceptance of candidate work.

The original full content manifest remains the preservation reference. A separate R2 before-hash manifest guards the planning files themselves against concurrent edits. The dated R1 export is not overwritten; a new R2 snapshot carries fresh structural and preservation reports. See the appended R2 section of [review/change history](REVIEW_AND_CHANGELOG.md) for measured outcomes and unchanged exclusions.


## Revision 3 band-first custody

R2's installed 16-document set was verified against its installation SHA-256 report before preparing R3. A separate `revision3-before.json` guards these same paths against concurrent edits. R3 changes only these planning Markdown files; it defers large-city benchmarks and makes adaptive detail apply from bands onward. Fresh final comparison covers the original tracked/dirty-file manifest and exact worktree registrations; final evidence is exported with R3, not mislabeled as a completed R2 check.

## R5 planning custody — 2026-10-07

R5 extends only the canonical future-planning Markdown for maps, world generation/imports and constructed material places. The root was rechecked at `11f085930462f981fcca45faf37b67d961196adb`, branch `checkpoint/dynamic-fission-provisional-successor-38`; tracked and staged diffs were empty before this update. Fresh per-document hashes guard installation against concurrent edits. Three new Markdown owners bring the canonical package to 19 files. Historical worktrees and supplied inputs remain protected; the delivery evidence records the final before/after checks. No new engine/source/parameter code or application execution is authorized by this update.

## R6 planning custody — 2026-10-07

R6 changes only future-planning Markdown. Fresh guards capture all 19 R5 document hashes and root HEAD `11f085930462f981fcca45faf37b67d961196adb`; tracked/staged diffs were empty. Four new canonical owners bring the package to 23 Markdown documents. The original source/worktree and supplied-input manifests remain the preservation baseline. No simulator source, dependency, parameter pack, implementation test, commit, stage, push or protected Task12 work is part of this revision. Final delivery reports identify the verified document endpoint and preservation scope.

## R7 planning custody

R7 starts from the R6 canonical 23-file planning package and adds one player-experience owner. It changes only planning Markdown, guarded by every original document hash and root HEAD before installation, with copies of changed originals in workspace evidence. Optional annexes and assistant-selected integration fixes do not authorize implementation, Task12, legacy source mutation, staging or commits. The dated R7 export carries fresh document checks, scoped review and original worktree/input preservation comparisons; older exports remain unchanged.
