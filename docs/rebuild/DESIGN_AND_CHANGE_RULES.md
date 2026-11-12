# Design, implementation and documentation rules

Status: canonical rules for future authorized work. No CI enforcement or new simulator exists yet. These rules supplement the existing active root `AGENTS.override.md`; its deterministic-core, worker-authority, causal-investigation, evidence and preservation requirements remain in force for existing code. Historical AGENTS/CLAUDE contracts apply to the revisions they describe, not automatically to the revised hybrid model. User revisions R37–R41 supersedes the former universal full-person constraint; read POPULATION_AND_HISTORY first for representation changes.

## Start and finish protocol

1. Read applicable instructions and root [PROJECT_STATE](../../PROJECT_STATE.md), then the affected canonical specification, stage and decisions. Verify checkout/branch/HEAD/dirty files before work; never infer the active implementation from folder recency.
2. Name authorized stage, requirements R*, contracts, assumptions AH*/A-E*/A-D*, decisions ADR*, file ownership, prohibited changes and evidence gate. Separate desired behavior from verified present state.
3. Record a consequential decision before or alongside its change. Examples: different state authority, time/units, empirical rate source, new causal input, schema migration, determinism scope or performance-driven approximation. Routine function names/layout inside a contract need no new ADR or permission.
4. Implement only the authorized stage. Establish meaningful failing behavioral checks where behavior changes; use the real production path for integration. Do not produce mirror-of-code tests or expensive mutation suites for cosmetic docs/UI changes. Inspect all audit script writes before execution; mutations use disposable copies/overlays only.
5. In the **same reviewable change**, update every affected canonical spec section, roadmap status, decision/research register and `PROJECT_STATE.md`. This covers substantive additions, modifications, removals, decisions, experiments and accepted stages—even a negative or inconclusive experiment. Documentation is a completion condition.
6. Record exact source/config/runtime, commands, outputs and what passed/failed/was not run; link evidence and precise next action. Historical results stay historical. A final accepted revision must be rechecked if later source changes affect its claim.
7. Review code/document consistency and required gates. Do not mark a stage complete while implementation and documentation disagree, research gaps invalidate its claimed scope, or independent acceptance required by the stage is absent. Do not self-promote a proposal to accepted.

This assignment creates uncommitted/unstaged planning docs only. A future stage authorization permits work within that stage, not automatic commits, pushes, merges, deploys, old-worktree cleanup or expansion into parked tasks. Follow explicit user authority for those operations.

## Architectural rules and review checks

| Rule | Enforceable review evidence |
|---|---|
| One authority for each mutable fact | Field ownership table and write-site inventory: world/in-situ stock, inventory lots, physical person state, social ties/commitments, knowledge store, runner schedule are distinct |
| One population model, bands first | Same causal/identity/history contracts from bands to kingdoms; small bands may keep every person detailed. No required anonymous fraction, city-specific population engine or W2/G17 dependency in S0–S4 |
| Both representations remain consequential | Detailed people plus background-exclusive counts form one physical population; anchors are not extra bodies. Background work/care/demography/learning consumes real capacity/resources; events expose individual versus batch resolution |
| Resolution and history are separate | Refine before individual-dependent events; preserve existing anchors/obligations; no invented past. Camera/history filters never alter causal state. Ordinary background opportunities remain eligible |
| Knowledge is limited | Decision function receives personal or coarse-local view, not global world; hidden-truth perturbation cannot change intent before observation |
| Facts, perception and presentation separate | Observer/query imports cannot write reducers; UI updates consume no randomness; generated prose cites events and cannot create them |
| Explicit units/time | Tagged boundary types, interval exposure and dimensional oracles; no tile count as distance or seasonal sample as elapsed time |
| Whole-hour atomicity | Journal/rollback includes IDs/RNG/scheduler; injected late-phase fault restores prior state; retry equals uninterrupted execution |
| Real work and material | Source removal→lot→processing/transport/transfer→intake closes; zero-worker acquisition refused; stored food may still be eaten |
| No hidden rescue or unexplained demography | No minimum food/labor/viability floor, invisible births, remote spouse/caregiver or automatic group absorption; legitimate decline/extinction allowed |
| Earlier mechanisms earn later complexity | Failed S1/S2 gate blocks dependent features; no culture/invention bonus to mask missing calories/care or wrong units |
| Causal diagnosis before tuning | Retained first-failure witness and negative control; coefficient changes justify cause and scope, not just prettier population curves |
| Runtime and data bounded | Local spatial queries, bounded candidate sets, measured working/archival storage, explicit capacity stop; no all-person pair loop by default |
| Memory cap effects honest | Behavioral memory compaction explicit and sensitivity-tested; diagnostic retention remains behavior-neutral; active obligations protected |
| Determinism/persistence scoped | Exact build/runtime/config guarantee, canonical order, recorded streams, validated schemas and corruption rejection; no imaginary old-save migration |
| Incremental complexity | Every field/module has current owner/reader/gate; no speculative institution fields in S0 and no global research meter |
| Rust-only authored implementation logic | Engine, native egui/eframe UI, CLI, normal tests, qualification/benchmark/docs tools and migrations use `.rs`; TOML/JSON/assets/docs are formats. Dependency native code is inventoried; no silently added TS UI or authored shader logic |
| Scientific humility operationalized | Parameter provenance, context/uncertainty, alternatives and independent pattern comparisons; test success is not realism |

## Stage completion and autonomy

An implementation agent may choose local helper names, private data structures, exact private column-buffer layout, error wording, UI spacing and test fixture organization when public contracts/behavior/units/claims remain unchanged. It may fix its own stage's revealed defects and perform bounded verification without asking again. Parallel work requires nonoverlapping file ownership and a named integration owner.

Revisit an ADR and seek a scope decision when changing the selected language/strategy, population representation or anchor identity, public mutation ownership, physical calendar, promised determinism, persistence compatibility, stage exclusions, empirical context, validation thresholds or evidence acceptance policy. When a clarification blocks only one domain, continue authorized independent research/documentation. Do not create approval bureaucracy for every parameter extraction or private function.

Before stage exit, the reviewer checks: requirement coverage; source and data provenance; fresh production-path evidence with negative cases; no unsupported claim; relevant uncertainty/sensitivity; resource/identity/time invariants; observer/cache/save parity; measured workload; old regression concept dispositions; accurate documentation and next action. Independent scientific validation is scoped by actual data, not the reviewer's confidence.

## Documentation authorities and stale-state handling

| Canonical file | Owns | Update trigger |
|---|---|---|
| `PROJECT_STATE.md` | Compact active status, exact baseline, current gate/blocker/next action | Every substantive change/decision/experiment/removal/acceptance |
| `INDEX.md` | Navigation, vision, package scope | Added/renamed deliverable, changed material limitation |
| `BASELINES_AND_PRESERVATION.md` | This assignment's frozen baseline/preservation record | Correct factual error by append-only correction; later tasks record a new baseline entry |
| `INPUTS_AND_RECONCILIATION.md` / `REPOSITORY_AUDIT.md` | Input claims/conflicts/crosswalk and revision-specific observations | New source, corrected claim or disposition; never silently rewrite historical observation |
| `POPULATION_AND_HISTORY.md` | Mixed population ownership, background activity, refinement/anchors and historical selection | Any resolution/identity/history policy change |
| `ARCHITECTURE_AND_MODEL.md` | Future/active model contracts, with status | Behavioral/interface/ownership/unit/schedule change |
| `RESEARCH_AND_ASSUMPTIONS.md` / human appendix | Sources, empirical limits, modeling assumptions and readiness | Parameter/source/mechanism/uncertainty/evidence change |
| `STRATEGY_AND_LANGUAGE.md` / `DECISIONS.md` | Strategy rationale and decision records | Consequential decision or reversal |
| `VALIDATION.md` | Scenario/gate definitions and claim scope | New or changed gate, denominator, horizon, threshold or analysis |
| `ROADMAP.md` / initial plan | Dependency status, task scope and delivery evidence | Prerequisite/status/scope change or task completion |
| `REVIEW_AND_CHANGELOG.md` | Append-only change/review/evidence history | Every substantive review/experiment/accepted stage |

`PROJECT_STATE.md` must remain a short entrypoint, not a pasted transcript. Keep historical observations in their revision record and point to current evidence. If a new project root replaces `next/`, move this entrypoint and canonical docs with it, update relative paths once, and leave an archival pointer. Do not maintain two competing active plans.

## Proposed freshness tooling—not implemented

S0 should add a Rust checker (`next/crates/society-checks/src/main.rs`, `cargo run --manifest-path next/Cargo.toml -p society-checks -- docs --manifest next/change-manifest.json`) and a minimal change manifest. It validates internal links/IDs, nonempty stage/decision fields, declared schema/version references, existence of implementation file targets marked implemented, and that substantive changed files name affected requirements/decisions/gates plus a PROJECT_STATE update. Documentation-only factual corrections are allowed with explicit classification. It cannot prove prose truth or scientific validity; reviewer checks remain necessary.

Future CI should run formatting/type/import/schema checks plus relevant behavioral tests and this checker. A narrow, documented waiver can cover a purely cosmetic edit with no affected model contract; waivers do not cover missing experiments or changed parameters. No such CI or enforcement is claimed installed in this planning assignment.

## Required handoff record

A handoff names exact checkout/revision and dirty caveats; delivered behavior/status; evidence/command paths and limits; unresolved failures/research; affected decision/source IDs; protected work; next authorized action. Do not ask a successor to rediscover all historical prose. Never describe a controlled seam pass as natural occurrence or an implemented candidate as accepted.

## R5 map and structure authority additions

| Canonical file | Owns | Update trigger |
|---|---|---|
| `MAP_SCALE_AND_WORLD_GENERATION.md` | Physical frames, camera scale, WorldPack, generation/import, spatial paging boundaries | Changed geography, provenance, extent or display/causal boundary |
| `BUILDINGS_AND_MATERIAL_LIFE.md` | Structure/kit/site identity, materials, heat, use and lifecycle | Changed construction, extraction, condition, occupancy, reuse or portable-site boundary |
| `RESEARCH_WORLD_AND_MATERIALS.md` | W/B sources and RB-W/RB-B qualification | New source/product/version, empirical scope or unresolved parameter |

Every instantiated structure has a stable compact core; camera/fame never chooses physical existence or consequential detail. Inventory is sole lot-balance/custody owner even for embodied material; structures reference it. Place, structure, portable kit, placement, residence and polity remain distinct. Render tiles and spatial index keys cannot become activity radii. Imported precision/epoch and synthetic assumptions stay explicit; no-data or uncertain archaeology cannot become invented certainty. R5 permitted the map/material expansion; R6 further expands the explicitly requested ideas/culture/institution topics. Other R4 feature requirements remain registered. Implementation remains separately authorized.

## R6 instruction to every future implementer

**Historically grounded mechanisms, open historical outcomes.** Read [mobile-band scope](MOBILE_BAND_FIRST_SLICE.md) and the [ideas/mobile-society research register](RESEARCH_IDEAS_AND_MOBILE_SOCIETIES.md) before expanding early human behavior. Every consequential parameter/mechanism must state its source/author/context/locator/access, observation versus inference, modeling assumption, units/uncertainty, alternatives and scoped validation. Missing evidence remains missing. Novel fictional forms are allowed within supported mechanisms; do not invent historical facts or claim a synthetic rate is measured.

Mobile people already have learned practices, relationships, engineering, meaning and social judgment. Do not delay all ritual/quantitative thought until cities or formal philosophy. Do not copy modern forager observations directly into universal prehistory, flatten mobile pastoralism into foraging, or impose a single cultural starting package. Formal disciplines later are possible institutions and practices, not a beginning-of-thought unlock.

Ideas are not limited to innovation; government/style names cannot select authoritative behavior. Knowledge owns private content/interpretation/access; social owns communicated responses and voluntary commitments; projects references commitments and owns task graphs; institutions owns prescriptions/roles/cases. No duplicate resource or promise ledger. Participant consent, compliance, recognition and coercion differ. Harmful proposals require actual affected persons and supported consequences, never demographic reward counters.

| Canonical file | Owns | Update trigger |
|---|---|---|
| `IDEAS_PROJECTS_AND_CULTURAL_EVOLUTION.md` | General idea/proposal/project lifecycle, learning and meaning | Changed candidate, commitment, execution, transmission or authorship contract |
| `EMERGENT_ARCHITECTURE_AND_INSTITUTIONS.md` | Generative form/math and executable rule arrangements | Changed component/rule vocabulary, evaluation, interpretation or classification |
| `MOBILE_BAND_FIRST_SLICE.md` | Early culturally competent band scope and exclusions | Changed initial repertoire, early mechanism or later prerequisite |
| `RESEARCH_IDEAS_AND_MOBILE_SOCIETIES.md` | J/M/K/I evidence, overlaps and RB-C qualification | New source, historical interpretation, parameter or remaining research gap |

## R7 delegated integration and player owner

The user delegated gap filling and requested optional annexes. R7 therefore specifies the affected R4 gameplay connections as well as physical/social boundaries; the earlier registration-only restriction no longer prevents these requested planning changes. Implementation authorization, preservation and historical-evidence rules remain unchanged. Attribute GD01–GD10 to assistant judgment under R72, not ten fabricated user quotations.

| Canonical file | Owns | Update trigger |
|---|---|---|
| `PLAYER_OBSERVATION_AND_INTERVENTION.md` | Close-follow perspective/episode product, finite powers, branch provenance and walkthroughs | Changed observer presentation, actual influence executor, identity/RNG/replay isolation, follow or retention behavior |

An annex never appears only to decorate a rendered scene. A promise or recognized rule never supplies physical work; a private interpretation never becomes common knowledge by sharing an ID. A sandbox branch never shares mutable state with its parent, reseeds inherited logical randomness by transport namespace, or counts as an unmodified validation seed. Apply the same documentation/provenance discipline to these changes as to the original simulator contracts.
