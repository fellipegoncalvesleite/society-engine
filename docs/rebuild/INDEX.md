# Society Engine — research architecture and implementation planning

**Current R7 package; R3 strategy retained: REBUILD in Rust, with a native desktop workbench, active background population and selectively detailed lives/history.** This supersedes the prior TypeScript/browser and universal-full-person recommendations. It does not implement a simulator or accept pending legacy candidates. Date: 2026-10-07. Start with [PROJECT_STATE](../../PROJECT_STATE.md) for current status and next action.

Bands come first. The user clarified that very large populations are a distant scenario and the same population system should govern bands through kingdoms, while asking for independent engineering judgment. Small bands may keep most or all members detailed; selective history still applies. Background inhabitants must still act and can become consequential. The new model combines heterogeneous local population units, detailed people, compact identity anchors and selective records. The old argument that aggregates are inherently disallowed is withdrawn; REBUILD is retained for the revised ownership/transition and ecological contracts, with REFINE reconsidered explicitly. [Full comparison, language options and reversal conditions](STRATEGY_AND_LANGUAGE.md).

R4 requirements: [R4 feature confirmation and registration](INPUTS_AND_RECONCILIATION.md#revision-4--feature-confirmation-and-registration-only) records the user's sandbox-influence choice and requested perception, ideas/failure, talks, lived-event history and close-follow UI. It distinguishes existing, partial and newly explicit coverage; no redesign or stage change was part of that registration. R5 separately authorized map/building decisions; R6 expands ideas, culture and emergent forms; R7 adds optional annexes and the delegated integration/product decisions. See the new owners below.

## Canonical owner and scope

Canonical files live at `/Users/fellipegoncalvesleite/society-engine/PROJECT_STATE.md` and `/Users/fellipegoncalvesleite/society-engine/docs/rebuild/`. They are intentionally unstaged/uncommitted. Root `ARCHITECTURE.md` continues to describe current legacy behavior; this directory describes the proposed future. An exported delivery copy is a dated read-only snapshot, not a second active specification.

The pasted request is the governing instruction. Attached historical Markdown is evidence of intent/status, not authorization to resume old tasks, overwrite work, send messages, commit or deploy. Full supplied files were read; representative repository paths and relevant history were inspected with an explicit coverage map. No exhaustive code audit is claimed. Thirty-eight present worktrees and six missing registrations were inventoried; no simulator tests, builds or performance benchmarks ran for this planning assignment.

**Input limitation:** the separate promised *Society Engine — Rebuild Direction* document was not available. Its contents were not invented. All three specifically supplied Markdown files and the pasted request are inventoried and reconciled; the synthesis of the missing notes remains incomplete. The recommendation is firm under the current explicit requirements and conditional on no material new constraints from that missing input. [Manifest, hashes, reading coverage and conflicts](INPUTS_AND_RECONCILIATION.md).

## Read the package by question

| Question / deliverable | Canonical file |
|---|---|
| What is current, accepted, proposed or blocked? | [PROJECT_STATE](../../PROJECT_STATE.md) |
| Which branch/tree/revision supports a claim, and what was preserved? | [BASELINES_AND_PRESERVATION](BASELINES_AND_PRESERVATION.md) |
| What was supplied, what conflicts, and where did every old ambition go? | [INPUTS_AND_RECONCILIATION](INPUTS_AND_RECONCILIATION.md) |
| What does the actual engine do, and which parts are causal/shadow/partial? | [REPOSITORY_AUDIT](REPOSITORY_AUDIT.md) |
| Why rebuild, and why one Rust implementation? | [STRATEGY_AND_LANGUAGE](STRATEGY_AND_LANGUAGE.md) |
| What was learned from papers, and what is still an assumption? | [RESEARCH_AND_ASSUMPTIONS](RESEARCH_AND_ASSUMPTIONS.md) |
| Which human studies support the mechanism and with what limits? | [RESEARCH_HUMAN_EVIDENCE](RESEARCH_HUMAN_EVIDENCE.md) |
| How can people propose everyday, strategic, political or novel solutions? | [IDEAS_PROJECTS_AND_CULTURAL_EVOLUTION](IDEAS_PROJECTS_AND_CULTURAL_EVOLUTION.md) |
| How do architecture, mathematics, government and formal traditions emerge? | [EMERGENT_ARCHITECTURE_AND_INSTITUTIONS](EMERGENT_ARCHITECTURE_AND_INSTITUTIONS.md) |
| What cultural and engineering life belongs to the first mobile bands? | [MOBILE_BAND_FIRST_SLICE](MOBILE_BAND_FIRST_SLICE.md) |
| What research grounds those mechanisms and what remains unknown? | [RESEARCH_IDEAS_AND_MOBILE_SOCIETIES](RESEARCH_IDEAS_AND_MOBILE_SOCIETIES.md) |
| How do close and country views share one physical map, including later generation/import? | [MAP_SCALE_AND_WORLD_GENERATION](MAP_SCALE_AND_WORLD_GENERATION.md) |
| How can the player follow events, distinguish accounts and introduce situations? | [PLAYER_OBSERVATION_AND_INTERVENTION](PLAYER_OBSERVATION_AND_INTERVENTION.md) |
| How do camps, buildings, materials and changing uses persist? | [BUILDINGS_AND_MATERIAL_LIFE](BUILDINGS_AND_MATERIAL_LIFE.md) |
| Which map datasets and construction evidence were checked? | [RESEARCH_WORLD_AND_MATERIALS](RESEARCH_WORLD_AND_MATERIALS.md) |
| How does one population model work from bands to kingdoms? | [POPULATION_AND_HISTORY](POPULATION_AND_HISTORY.md) |
| What owns each fact, how does a tick work, and how does the product inspect it? | [ARCHITECTURE_AND_MODEL](ARCHITECTURE_AND_MODEL.md) |
| What may an implementer decide, and what must change with the code? | [DESIGN_AND_CHANGE_RULES](DESIGN_AND_CHANGE_RULES.md) |
| What counts as verification, capability, empirical validation and performance evidence? | [VALIDATION](VALIDATION.md) |
| Which mechanisms unlock which stages, including distant ambitions? | [ROADMAP](ROADMAP.md) |
| What exact tasks/files/interfaces/tests build the first foundation and slice? | [INITIAL_IMPLEMENTATION_PLAN](INITIAL_IMPLEMENTATION_PLAN.md) |
| Which consequential choices were made and why were alternatives rejected? | [DECISIONS](DECISIONS.md) |
| What did reviewers find, what changed, and what was actually checked? | [REVIEW_AND_CHANGELOG](REVIEW_AND_CHANGELOG.md) |

## Consolidated direction

First build an environment that changes without humans: water, plants and animals with finite stocks, trophic flows and reproducible forcing. Then establish a small detailed-person reference with real acquisition, intake, care and travel. Add local background units that batch consequential work and demography; mixed population totals combine exclusive coarse counts and detailed bodies. Required identity can emerge before an individual-dependent event; anonymous pasts remain unknown. Perception and testimony determine what each person can attempt. First-slice outcome learning is small but causal. Social relationships, innovation and institutions become richer only after this foundation earns its evidence.

```mermaid
flowchart LR
  S0[Contracts and measured feasibility] --> S1[Independent physical ecology]
  S1 --> S2[Living bands practical ideas culture and close following]
  S2 --> SH[S2H Background population and history qualification]
  SH --> S3[Negotiated relations and group change]
  S3 --> S4[Personal innovation and culture]
  S4 --> S5[Regional material lives and places]
  S5 --> S6[Optional institutions and polities]
  S6 --> S7[Long histories scale and whole-system audit]
  Q[Qualified research and scenario evidence] -. each stage .-> S2
  D[Persistence diagnostics and read-only UI] -. from S0 onward .-> S7
```

This is dependency order for engineering, not a law of history. Mobile groups need not become agricultural; exchange need not wait for states; settlements and authority can fail or change. Later stages preserve the broad ambition without pretending their empirical equations or implementations are settled.

The first detailed reference is **S0–S2**, including real infant provision. The same mixed-capable engine serves all scales; S2H qualifies approximation on bands, without forcing a coarse fraction. Large-city W2/G17 work is deferred to S7 after S5/S6, outside the initial plan. It includes minimal partnership, sharing, care, personal knowledge, solitary living and physical departure/joining before testing multiple generations. Source-qualified ecology and age-specific biology remain prerequisites to empirical claims. [Nineteen implementation tasks](INITIAL_IMPLEMENTATION_PLAN.md) define boundaries, signatures, positive/negative witnesses, commands to create and evidence to collect.

## Status and evidence vocabulary

| Term | Meaning here |
|---|---|
| Desired | Current user product requirement; code need not already satisfy it |
| Observed present | Behavior traced at a named source revision; not automatically tested today |
| Accepted | An explicit review decision within a named revision/scope; newest commit alone is insufficient |
| Candidate | Implemented/proposed work still awaiting required review or acceptance |
| Verified | Demonstrated conformance to specified rules in a declared test scope |
| Calibrated | Parameters estimated/tuned against named evidence with a recorded method |
| Validated for context | Independent patterns support the declared model scope; not universal human realism |
| Planned | Contract or task described here; no claim of implemented behavior |
| Incomplete | Required input, exposure, endpoint or evidence is missing; distinct from a modeled extinction |
| Deferred | Explicit later destination/dependency, not silently forgotten |

Person, band, residence, household, culture and polity are distinct. World truth, personal belief and observer explanation have separate owners. Knowing a design, practicing it, adopting it and demonstrating benefit are distinct. Full [glossary and source provenance](INPUTS_AND_RECONCILIATION.md#3-canonical-terminology-and-useful-design-concepts).

## Traceability map and use

| ID family | Where defined / role |
|---|---|
| REQ, CB, CR, DG, MISS, INDIRECT | Input manifest; exact paths/versions/reading status |
| R01–R72 / C01–C22 | Original and revised user requirements/conflicts; R37–R41 establish adaptive detail/history and band-first delivery |
| OLD-* / X-* / A01–A29 / D01–D18 | All 47 old roadmap entries / additional foundation programs / ambitions / DIAG lessons |
| F01–F45; R/A/C/T revision legend | Audit feature dispositions and exact-tree attribution; audit T means protected terrain work, not a literature source |
| H01–H19 / AH01–AH22 / RB-H01–RB-H12 | Human/methodology sources, assumptions, qualification backlog |
| E01–E04 / A-E01–A-E09 / A-D01–A-D29 / RB-E01–RB-E06 | Ecology/energy sources, ecological and engineering assumptions, research tasks |
| Technical T01–T09 | Official tooling sources in strategy; distinguish from plan task T01–T16 by document/context |
| ADR-001–ADR-028 | Populated decisions; stable IDs with explicit revisit conditions |
| S0–S7 plus S2H / plan T01–T16 plus T11A/T12A/T14A | Dependency stages / future executable implementation tasks |
| W0–W3 / V0–V11 / G00–G27 | Engineering workloads / scenarios / scoped acceptance gates |

The supplied requirement table gives each current requirement a destination and evidence obligation. The complete ten-column old-roadmap matrix carries sources, observed status, useful concept, limitation, disposition, subsystem, dependency and gate. The audit does the same for implemented features. Read linked canonical owners when a crosswalk summarizes them; do not tune a duplicate gate description independently.

## Delivery limits and next action

The research register covers foundational mechanisms and major later questions, with section/table locators and access levels. It is not a finished ecological/demographic parameter pack. Mortality/fertility exposure, care and nutrition, climate/vegetation/fauna rates and empirical validation patterns still require contextual extraction/qualification. No plausible-looking number is promoted to a measured default. W1 speed/memory targets and cognitive limits are explicit engineering assumptions.

The next implementation action, after separate S0 authorization, is T01: establish an isolated Rust workspace, strict boundaries, manifest/gate contracts and documentation checks. S0 then proves atomic runner/persistence/native-host parity and measures a workload-shaped proxy; S1 earns no-human ecology; S2 earns functioning bands, their detailed comparator and independent patterns; S2H tests band-scale mixed conservation, approximation error, ordinary emergence and camera/history neutrality. Missing empirical evidence may leave a verified candidate, but cannot unlock a stage that requires scientific acceptance. Task12 remains parked and DIAG Phase3 remains candidate-scoped.

The selected destination remains **REBUILD**: local heterogeneous population, detailed/anchored lives and representation transitions need a coherent authority model that the legacy does not already provide. Anonymous background representation is now explicitly permitted; the former blanket all-person rationale is superseded. The old repository remains valuable evidence; its preservation is part of the plan.

R5 locks one metre-based world with four smooth viewing bookmarks (0.25 / 4 / 64 / 1,024 metres per logical pixel). Every constructed structure has a compact stable record; optional detail follows physical need, not fame. Minimal nomadic shelters, fuel/heat and water collection join S2 through T12A. The realistic regional generator, offline real-world importer, geology, quarries/mines, wells and richer buildings are S5 work. Wider map dimensions are qualified later, not an early giant-world benchmark. R5 introduced evidence IDs W01–W10/B01–B09; R7 extends the material register through B12. Research tasks RB-W/RB-B remain with that owner.

R6 broadens ideas beyond invention: concerns/aspirations → candidates → communicated proposals → responses/commitments → projects/attempts → observed consequences → learning/transmission/reinterpretation. Architecture is generated from admitted components and construction operations; institutions from rules, roles and actual practices. Historical names remain descriptions or actor-created terms, never causal type switches. Early bands already have practical engineering, quantitative judgments, learning, selected meaningful practices and social thought; later formal disciplines are optional developments. New J/M/K/I evidence and RB-C01–10 qualification tasks support this scope. R6 produced 23 canonical documents; R7 now contains 24 after adding the player owner. It is still planning only.

R7 adds optional annexes and fills ten selected integration gaps under explicit user delegation. [Player experience](PLAYER_OBSERVATION_AND_INTERVENTION.md) now gives R45–R49 a bounded early design. [Buildings](BUILDINGS_AND_MATERIAL_LIFE.md) owns additions/shared space/local repair; [ideas](IDEAS_PROJECTS_AND_CULTURAL_EVOLUTION.md) owns situated terms, permission, understanding and intention continuity. ADR-026–028, A-D26–29 and G27 record the choices and future tests. These complete selected planning connections, not implementation or all remaining research.
