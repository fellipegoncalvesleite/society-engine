# Society Engine S0–S2H implementation plan — revision 7

Status: **proposed Rust REBUILD; planning only**. Revision 3 makes functioning bands the first product and adaptive detail the shared model at every scale. It removes the distant large-population benchmark from these initial tasks. No simulator, Cargo workspace, benchmark result or completed checkbox is delivered here. Future execution requires separate implementation authorization; this document does not authorize commits, releases or resuming protected legacy work.

The chosen product is a native desktop workbench built with Rust and egui/eframe, sharing one Rust engine with the CLI and tests. This is the architect's workload-based judgment, not measured proof of Rust performance. Browser delivery was an earlier design assumption, not a user requirement. Read [strategy](STRATEGY_AND_LANGUAGE.md), [architecture](ARCHITECTURE_AND_MODEL.md), [population and history](POPULATION_AND_HISTORY.md), [validation](VALIDATION.md), [research](RESEARCH_AND_ASSUMPTIONS.md), [roadmap](ROADMAP.md) and [rules](DESIGN_AND_CHANGE_RULES.md) before execution. Those documents own policy; this plan owns concrete task decomposition.

## Scope, workloads and invariants

S0 establishes one hybrid-capable owner, executable contracts, native/CLI parity and tiny mixed-representation fixtures. S1 establishes independently advancing ecology. S2 delivers functioning bands with survival, minimal learning, care, sharing, reproduction and movement under that same population model. S2H qualifies approximation and selective history at band scale. A fully detailed configuration of the same engine is the small validation comparator, not a separate product or an engine to replace later. S2 also includes inherited culture, practical ideas/projects, selected meaning/transmission and minimal sharing/coordination prescriptions. Regional provisioning, urban specialization and richer durable institutions remain S5/S6 work; richer negotiation follows S3 and rich innovation S4/G13. Distant city-scale workloads do not gate any task in this plan.

Adaptive detail is universal; a fixed aggregation ratio is not. Small bands may keep most or all people detailed because kinship, caregiving, rare skills and individual contacts are consequential and affordable. No anonymous quota is required. History remains selective even in an entirely detailed band: lack of recorded fame never downgrades causal resolution. Larger societies will reuse these contracts rather than introducing a second population engine.

| Workload | Explicit role |
|---|---|
| W0 / V0 | 4×4 cells, 0–12 people; exact contract fixtures, including detailed/background transfers, anchors and rollback |
| V1 | Zero humans, three ecological regimes; declared 20-year spin-up and 50-year observation, without assuming convergence |
| V2 | 12 named people/dependents, two years; 30–365-day movement/care witnesses |
| W1 / V3 detailed comparator | Same engine with all members detailed; 32×32 cells of 1 km², 200 initial people in eight residences, 120 years; initial capacity 1,000. These are band-network validation fixtures, not a required product population or representation ratio |
| V6 adaptive-detail bands | Matched small V2/W1 scenarios; fully detailed and eligible mixed configurations, including zero background blocks where necessary. G14–G16 qualify ownership, approximation and selective history without imposing a coarse quota |

W1 provisional targets remain ≥10 simulated days/s headless, ≤512 MiB process RSS, native UI ≥30 fps and pause acknowledgment ≤250 ms on a declared four-core/16 GiB machine. Measure the band workload and matched representation configurations, including scarcity, movement and refinement bursts. Missing a budget is a reported result, never permission to discard important relationships, force coarse representation or silently lower the workload. No large-city population, throughput or memory target belongs to S0–S2H.

- Every newly authored engine, UI, normal test, CLI, migration and checking tool is Rust. TOML, JSON and Markdown are configuration/data. Dependencies may contain other languages; inventory versions/licenses. No new JS/TS/Python sidecar or legacy engine import.
- One runner owns committed causal state. Domain stores have one writer: knowledge owns epistemic state; inventory owns portable lots; ecology owns in-situ resources; population owns representation membership/counts; social owns objective relations and accepted voluntary commitments/care obligations; institutions owns normative prescriptions, roles and cases, starting with its minimal S2 subset. UI and history retention do not own biology.
- `N = living_detailed_people + sum(background_block.headcount)`. Households are grouping references, not extra population. Anchor IDs identify a subset already counted in background blocks; never add them again. Dead/archive records are not living headcount.
- All representations initially settle the same `[H,H+1)` interval with integer hours and a 365×24 calendar. Daily-batched background schedules require a later explicit approximation decision and paired validation; they are not an untested S0 shortcut.
- Promotion/demotion is an atomic transfer of population, reserves, goods, eligibility, obligations and retained knowledge. Refinement happens before a mechanism requires a specific actor or recipient. Biological/social ineligibility can refuse an attempt. Technical refinement-capacity failure instead rolls back and pauses the hour, preserving the opportunity and RNG state for retry; it cannot become an in-world refusal, skipped attempt or fabricated outcome.
- Resolution policy uses causal requirements and declared capacity, never camera position, selected history, prestige or future narrative importance. Unobserved people retain work, care, mortality, reproduction and learning/innovation opportunities. Rich invention later refines an eligible background participant before its attempt/outcome, not after selecting a successful inventor.
- An entirely detailed small band is a valid state of the same mixed-capable model. Background execution is exercised in bounded qualification fixtures, but routine play never needs to invent anonymous members just to use that capability. S2H accepts or rejects specific approximations; it does not switch the product to a new engine.
- Exact replay is scoped to the same build/platform, configuration, resolution policy, RNG version and commands. Different resolution models require G15 error analysis, not an unsupported promise of bitwise identity. Camera/history changes require exact causal parity within a fixed model.

## Proposed workspace and interfaces

All paths below are **future files**, relative to an isolated authorized checkout. `core:` means `next/crates/society-core/`; `cli:`, `ui:` and `checks:` mean the corresponding `society-cli`, `society-ui`, `society-checks` crates. Root `PROJECT_STATE.md` and canonical documentation remain outside `next/`.

```text
next/
  Cargo.toml  Cargo.lock  rust-toolchain.toml  AGENTS.md
  crates/
    society-core/src/{core,scenario,runner,world,ecology,population,
                      people,knowledge,cognition,inventory,subsistence,
                      social,movement,structures,projects,institutions,persistence,diagnostics}/
    society-core/tests/                 # Rust integration tests named below
    society-cli/src/{main,gate,qualify,ensemble,benchmark}.rs
    society-ui/src/{main,host,app,map,inspectors,history}.rs
    society-checks/src/main.rs          # documentation/contract checks
  scenarios/{v0_contract,v1_no_human,v2_survival,v3_generations,v6_bands}.json
  parameters/synthetic_contracts.json  # qualified pack only after T05
  research/{parameter_extraction,validation_preregistration}.md
  evidence/<gate>/<unique-run-id>/     # generated during execution
```

Use Rust newtypes for `Hour(u64)`, durations, physical units and opaque non-reused IDs; checked arithmetic rejects overflow. Domain failures are typed enums, not unchecked strings. Proposed entrypoints are `create_runner(manifest, assets) -> Result<Runner, DomainError>` and `restore_runner(snapshot, assets) -> Result<Runner, DomainError>`. `Runner` exposes `advance(hours)`, typed `command`, immutable `query` and committed `snapshot`; concrete borrowing/serialization types are settled in T01/T04.

`RunState` persists versions, hour, IDs, RNG streams/counters, scheduler, domain stores, exclusive representation registry and resolution policy. `BackgroundBlock` stores headcount, local/household membership, demographic/condition strata, work/care exposures and references to domain-owned reserves, obligations and knowledge strata. Knowledge alone owns coarse carrier/skill information, including required overlaps. It is not a city-wide knowledge union. `PromotionRequest` names eligible block/anchor, causal reason and hour; `PromotionReceipt` accounts for every debit/credit and provenance. Unrecorded individual past stays unknown. `HistorySelection` is observer state, independent of representation; retention cannot confer immunity or suppress death.

All future commands start from the implementation checkout root and explicitly name `next/Cargo.toml`. T01 defines CLI `gate`, `qualify`, `ensemble`, `benchmark` subcommands and rejects existing evidence directories. Gate exit 0 = PASS, 1 = FAIL, 2 = INCOMPLETE; reports include executable/diff digest, inputs, environment, exact command, raw measurements, witnesses and limits. Commands are examples to implement, not verified existing commands.

## Dependencies and common completion rule

```mermaid
flowchart LR
  T01 --> T02 --> T03 --> T04
  T01 --> T05
  T04 --> T06 --> T07 --> T08 --> T09
  T05 --> T09
  T04 --> T10 --> T11
  T09 --> T12
  T11 --> T11A --> T12 --> T12A --> T13 --> T14 --> T14A --> T15 --> T16
  T05 --> T13
  T09 --> T16
```

T05 research can run alongside synthetic contract/ecology work. Isolated T10/T11 fixtures may be prepared before S1 acceptance; integrated S2 coupling cannot bypass S1 gates. One integrator owns workspace/schema files. Each task requires meaningful positive/negative assertions, focused implementation, measured evidence and same-change state/spec/decision updates. Loader failures are not behavioral test failures. No task completion implies empirical validation or independent acceptance.

## T01 — Establish the Rust workspace and typed boundary (S0)

**Depends:** future authorization, exact checkout and preservation inventory. **Files:** workspace/toolchain manifests and four crate manifests; `core:src/{lib.rs,scenario/schema.rs,runner/protocol.rs,core/error.rs}`, `cli:src/{main,gate}.rs`, a minimal valid `ui:src/main.rs` target, `checks:src/main.rs`, `core:tests/schema.rs`.

- Create a minimal compilable target for all four crates before the workspace check; T04 extends the UI placeholder with native hosting.
- Pin mutually compatible Rust/compiler target, egui/eframe, serialization, CLI and test dependencies after checking current official documentation and licenses. Commit no dependency install or source change during this planning task. Document native graphics/build requirements and unsupported platforms.
- Define typed manifests, commands, errors and gate reports. Reject duplicate identities, invalid population partitions, negative/nonfinite quantities, impossible horizons and synthetic packs mislabeled empirical. Define command idempotence and refusal of same-sequence/different-payload messages.
- Implement the Rust documentation checker over a declared changed-file manifest: linked IDs/files, actual versus proposed status, source changes mapped to requirements/decisions/gates, and `PROJECT_STATE.md` updates. Preserve unrelated instructions; reject new authored logic outside Rust and legacy-engine dependencies.
- **Check:** `cargo test --manifest-path next/Cargo.toml -p society-core --test schema`; `cargo check --manifest-path next/Cargo.toml --workspace`; `cargo run --manifest-path next/Cargo.toml -p society-checks -- docs --manifest next/change-manifest.json` after that manifest/schema exists.
- **Evidence/exit:** pinned reproducible shell, valid/invalid schema witnesses and documented checker limitations. An empty UI is not model progress.

- **R5 addition:** `scenario/world_pack.rs` defines immutable pack/frame/source/version/hash/epoch identities and mutable-state references. Reject mismatched coordinate units/frames and missing assets. Minimal `StructureId`, kit and placement identities are schema boundaries, not a complete S5 building implementation.

- **R6 addition:** schemas distinguish knowledge-owned IdeaId/IdeaVersionId and access, social ProposalId/responses/commitments, ProjectId/task graph, AttemptId, and minimal institution/practice IDs/versions. Do not install a governmentType/style switch or make a shared content store public knowledge. Later rich role/case schemas extend this owner without copying it.

## T02 — Units, identity, clock and random streams (S0 / G00)

**Depends:** T01. **Files:** `core:src/core/{ids,units,clock,rng}.rs`, `core:tests/primitives.rs`. **Contract:** checked ID allocation, interval probability and versioned keyed random draws with recorded draw references.

- Select an explicit PRNG algorithm/version, seed expansion and published known-answer vectors; record reduction/order rules. Persist all counters. No wall clock, hash-map iteration, UI requests or diagnostics may choose causal draw order.
- Assert non-reused IDs and overflow refusal; 0/1/23/24/25/8760-hour boundaries; 1 mm over 1 m² = 0.001 m³ = 1 L. Compile-fail examples reject mixed physical units. Convert annual probability using its documented within-bin hazard assumption, not an annual probability per hour.
- Distinguish `PersonId`, optional `AnchorId`, block and household IDs. Anchors do not allocate another unit of population; ID reuse cannot resurrect a dead person. Refinement draw keys depend on causal opportunity and source membership, not observer selection.
- **Check:** `cargo test --manifest-path next/Cargo.toml -p society-core --test primitives`.
- **Evidence/exit:** vector provenance, dimensional oracles, deterministic keys and exact counted identities; lifecycle assertions reopen in T13.

- **R5 addition:** typed local metric positions/frame IDs, elevation datum and m² prevent degrees/pixels/cell indices from masquerading as metres. Check frame conversion round trips and overflow at selected bounds; source accuracy remains separate from numerical precision. Add non-reused structure/kit/placement IDs.

## T03 — Atomic hour and mixed-population transfer (S0 / G01–G02, G14 foundation)

**Depends:** T02. **Files:** `core:src/{inventory/journal.rs,runner/hour.rs,runner/scheduler.rs,population/registry.rs,population/refinement.rs}`, `core:tests/atomic_hour.rs` and `population_boundary.rs`.

- Journal all touched causal fields, allocators, RNG, pending events and representation membership. Defer host/archive writes until invariants pass. Roll back the entire hour on failure; publish only an external diagnostic.
- W0 fixture: detailed people plus a background block containing an anchored subset. Promote an eligible anchored and unanchored participant; debit block exactly once and transfer conserved quantities. Demote only into a compatible block with required identity/obligations retained. Household and anchor indexes never add headcount.
- Exercise the architecture's ordered pre-execution refinement hooks before intent generation and any identity-dependent lifecycle draw; demotion occurs only at the safe hour-end boundary. No successful event is selected before its required actor exists.
- Inject faults before/after block debit, person insertion, reserve/lot transfer and event allocation. Retry must equal uninterrupted execution. Double promotion, negative residual count, incompatible demotion, missing caregiver reference and duplicate custody are rejected without changes.
- **Check:** `cargo test --manifest-path next/Cargo.toml -p society-core --test atomic_hour --test population_boundary`.
- **Evidence/exit:** conservation receipts, every fault/retry digest and scratch bounds. These exact synthetic transfers establish G14 mechanics, not acceptable biological aggregation error.

## T04 — Runner, persistence and native host feasibility (S0)

**Depends:** T03. **Files:** `core:src/{runner/runner.rs,persistence/schema.rs,persistence/codec.rs}`, `ui:src/{main,host,app}.rs`, `cli:src/benchmark.rs`, `core:tests/{runner,persistence,isolation}.rs`, `ui:tests/host.rs`.

- Serialize complete detailed/background/anchor ownership, shared clock, scheduler, RNG, obligations and resolution policy. Reject corrupt checksums, unknown schemas, missing assets and dangling references before replacing the active runner. No silent reconstruction of lost personal history.
- Compare [240], [24×10] and [1×240] advances, fresh processes, alternating independent worlds, and restored mixed state with uninterrupted state for seeds 0–31. Canonical serialization must not depend on collection iteration order.
- Run causal execution on one simulation thread; egui renders immutable snapshots over bounded channels. Pump complete-hour batches and check pause between hours. Test pause during an active long request, committed-boundary acknowledgment, bounded queues, resume parity and shutdown. A years-long synchronous UI callback is unacceptable.
- **Check:** `cargo test --manifest-path next/Cargo.toml -p society-core --test runner --test persistence --test isolation`; `cargo test --manifest-path next/Cargo.toml -p society-ui --test host`.
- **Evidence/exit:** native/CLI parity, fault witnesses and measured band-sized allocation/transport proxy. S0 requires actual host feasibility; proxy timing does not close production G12 or biological validation. Do not add city-scale allocation infrastructure to this task.

- **R5 addition:** save/retry owns structure/placement/index references and unique lot custody; mismatch in WorldPack hash refuses restore. Render-cache eviction and alternate view-tile arrival cannot alter causal state. Exercise a cross-index-boundary structure without duplicate identity.

- **R6 addition:** snapshot/rollback includes ideas, carrier access, proposals/responses, social commitments, project/task dependencies and minimal normative arrangements. Validate references and no duplicate reservation/commitment owners. A committed H+1 response cannot create earlier work or a lesson from rolled-back evidence.

- **R7 branch contracts:** propose `core:src/persistence/branch.rs`, `core:tests/branch.rs`. Plan/validate/rebase a child RunId using a complete reference mapping and independent mutable stores; preserve immutable ancestry, logical RNG keys/counters, future-allocation correspondence, pending records and command position. Child starts paused. Test no-op branch versus normalized parent continuation (including new births/lots/events), corrupted/missing mapping rejection, failure isolation and save/replay. Inherited pre-checkpoint commands are not executed again; renderer caches/selection are noncausal and retarget only through mapping. Synthetic fixtures precede S2's actual intervention executors.

## T05 — Qualify biology and aggregation assumptions

**Depends:** T01 contracts; extraction can proceed independently. **Files:** `core:src/scenario/parameters.rs`, `cli:src/qualify.rs`, research records, `core:tests/qualification.rs`.

- Extract source-specific ecology, mortality/fertility, work/travel, care and feeding parameters with units, uncertainty and transformation derivations. Include lactation donor costs, infant compatibility and feeding time. Separate all-cause baseline hazards from explicit scarcity/injury and births/person-time from conception eligibility.
- Qualify band-scale mixed-model abstractions: household versus microcohort eligibility, within-block heterogeneity, care dependency, partner availability, skill/contact opportunities, refinement triggers and demotion exclusions. Identify information lost by aggregation and cases that require most/all members to remain detailed. No paper licenses arbitrary block sizes, a compulsory coarse fraction or perfect interchangeability of people.
- Predeclare G04/G10 empirical patterns, calibration/holdout split, G15 observables/error margins and representative regimes before inspecting results. Synthetic parameter packs remain usable for engineering tests but cannot close empirical or approximation-adequacy claims.
- **Check:** `cargo test --manifest-path next/Cargo.toml -p society-core --test qualification`; future `cargo run --manifest-path next/Cargo.toml -p society-cli -- qualify --pack next/parameters/qualified_context.json` only once qualified data exists.
- **Evidence/exit:** source-linked pack/pre-registration or explicit missing fields with INCOMPLETE status; no manufactured rates to guarantee survival.

- **R5 addition:** qualify RB-B01–03/RB-B05 shelter/exposure, assembly/carry/repair/fuel and water assumptions; declare wind/wetness/temperature forcing and ventilation/hazard limits. Separate thermal from food-energy units and reconcile mortality exposure to avoid double charging. Synthetic heat coefficients cannot close G10/G20 empirical scope.

- **R6 addition:** qualify initial repertoires, practical measurement/idea/learning/ritual mechanisms through RB-C01–04/06/10. Record observation versus inference versus assumption, age/context/sample/access limits and competing models. Do not import an ethnographic rate or artifact interpretation as a universal band parameter.

## T06 — Physical geography and conserved water (S1 / G03, G05)

**Depends:** T04 and declared T05 parameter status. **Files:** `core:src/world/{geometry,generate,forcing,water}.rs`, `core:tests/water.rs`, V1 manifest. **Contract:** `plan_water(view, forcing, duration) -> Result<WaterFluxPlan, DomainError>`.

- Implement metre-based cells/subcell barriers, seeded terrain, outlets and retained basin area-volume/spill curves. Keep geometry separate from display simplification; do not import parked Task12 compiler work as accepted physics.
- Assert 1 mm on 1 km² imports 1,000 m³; dry stores cannot evaporate/withdraw water; rain−ET−outflow closes against storage change. Closed basins retain water until their actual spill condition. Reject malformed routing/volume curves.
- Preserve identical physical behavior with zero people. Renaming IDs cannot change topology; domain extension affects interiors only through declared boundary changes. Include within-cell distances and anisotropic edge fixtures.
- **Check:** `cargo test --manifest-path next/Cargo.toml -p society-core --test water`.
- **Evidence/exit:** water ledger, generator/forcing identities and invalid-geometry witnesses; independent environmental state exists before human consumers.

- **R5 addition:** the S1 generator is a small synthetic fixture builder. Use fixed domain/coordinate/version keys; test generated terrain/drainage equality under alternate tile request order and declared index partitioning. Fine views cannot invent causal terrain. Regional realistic generation/imports are S5. Provide bounded temperature/wind/wetness forcing and surface resource identities needed by T12A; the daily table is not a full microclimate solver.

## T07 — Plant production, competition and dispersal (S1)

**Depends:** T06. **Files:** `core:src/ecology/{types,plants}.rs`, `core:tests/plants.rs`. **Contract:** planned fluxes consume common-start water/area and explicit interval duration.

- Represent two plant groups with structural, edible, seed and detrital dry-mass stores. Growth uses qualified or explicitly synthetic response equations and an acknowledged fixed fertility index; photosynthesis is a declared environmental import.
- Verify germination consumes seeds, dispersal transfers donor stock, competition shares finite water/area, and respiration/decomposition have sinks. Zero plants/seeds/immigration stays extinct; phenology never refills food to match population.
- Exercise actual runner updates with no human stores, reordered inputs and failed-hour rollback. Gathering's later edible-stock debit must use this same authority.
- **Check:** `cargo test --manifest-path next/Cargo.toml -p society-core --test plants`.
- **Evidence/exit:** per-store closure and limiting-condition controls; ecological plausibility remains contingent on G04/G05 qualification.

## T08 — Finite fauna and trophic coupling (S1)

**Depends:** T07/T05. **Files:** `core:src/ecology/{fauna,step}.rs`, `core:tests/trophic.rs`. **Contract:** cohort flux proposals with integer abundance and explicit biomass/reserve accounting.

- Implement one herbivore/predator, age/reproductive state, consumption, costly reproduction, movement and death. Select a declared Type II/III response before fitting. No global lexical admission cap or spontaneous revival.
- Test prey death and predator assimilation as one transaction, breeding energy costs, different-capacity transfers in absolute headcount/biomass, and zero-human execution. Permuting IDs must not move stock. Inject failure after prey reservation and restore both sides.
- Fauna compression merges compatible ecological states only; quantify approximation error. Human background representation uses its own eligibility/obligation contract and cannot inherit an animal cohort policy automatically.
- **Check:** `cargo test --manifest-path next/Cargo.toml -p society-core --test trophic`.
- **Evidence/exit:** linked source/consumer ledger, reproduction/death and boundedness witnesses; predator survival in every regime is not required.

## T09 — Autonomous ecology and numerical review (S1 gate)

**Depends:** T06–T08 and T05 claim qualification. **Files:** `core:tests/no_human.rs`, `cli:src/ensemble.rs`, G03–G05 handlers.

- Run V1 at 32 seeds × three regimes, including drought and predator removal, retaining failures. Distinguish mechanism persistence from empirical pattern acceptance.
- Run eight paired seeds over ten years at 24/12-hour ecology and 1/0.5-km cells over equal area. Preserve integrated exogenous rainfall/PET/light and coefficients; recompute state-dependent fluxes/hazards per substep. Test constant-state hazard composition separately. Predeclare near-zero handling and provisional 5% median numerical target.
- **Check:** `cargo test --manifest-path next/Cargo.toml -p society-core --test no_human`; `cargo run --release --manifest-path next/Cargo.toml -p society-cli -- gate --gate G04 --manifest next/scenarios/v1_no_human.json --out next/evidence/g04/review-01`.
- **Evidence/exit:** conservation, trajectory/intervention and convergence reports. Unqualified source patterns stay INCOMPLETE. Synthetic S2 fixtures may proceed independently; production human coupling requires accepted S1 gates.

## T10 — Living bands, adaptive detail and the detailed comparator (S2 foundation)

**Depends:** T04; integrated environment requires T09. **Files:** `core:src/{people/types.rs,people/initialize.rs,people/physiology.rs,population/background.rs,social/types.rs,knowledge/initialize.rs}`, `core:tests/initial_population.rs`.

- Create functioning V2 bands under the mixed-capable population owner, with explicit scenario ages, reserves, kin/partnership/care, locations and resource provenance. Keep people detailed whenever the mechanisms need it, including an entirely detailed small band. Configure V2/W1 fully detailed comparators through the same engine and APIs. Reject duplicate IDs, ancestry cycles and unsupported initial dependents; never manufacture past births.
- Initialize inherited practice/claim/value state through knowledge after identities/relationships exist and before initial observations, first policy or snapshot. Use the source-qualified scenario repertoire manifest and heterogeneous person/background carrier access, not a universal culture inventory; preserve unknown origins/teachers without invented episodes. Social and institutions initialize any declared commitments and minimal prescriptions through their own owners (integrated in T11A). Test asymmetric starting carriers and reject unsupported or mislabeled inherited capability. T11 verifies that only each carrier's admitted state affects their policy.
- Define background strata sufficient to expose age/reproductive condition, available workers, care demand/capacity, illness/reserves and local contacts. Group totals are derived from the exclusive registry. Test exact N with household references and anchored subsets; an anchor is not automatically fully detailed.
- Initialize eligible mixed band fixtures by documented aggregation of a known comparator state, preserving conserved totals and retained facts. Store approximation losses; forbid reconstructing detailed past from discarded distributions. States requiring unresolved specific relations remain detailed or anchored with adequate retained state. Include a case where all members legitimately stay detailed despite selective historical retention.
- Anonymous promotion reconstructs a conditional present state with its constraints, seed and uncertainty recorded: a sampled age is not a known birthday. Existing anchors retain exact protected facts. Shared pantry/property remains shared; promotion cannot copy household wealth.
- **Check:** `cargo test --manifest-path next/Cargo.toml -p society-core --test initial_population`.
- **Evidence/exit:** a functioning band representation, eligible strata and one ownership ledger across adaptive/detailed configurations. Numerical aggregation is not demographic validation; S2H qualifies its scope before later systems depend on it.

## T11 — Local knowledge, policy and refinement eligibility (S2)

**Depends:** T10. **Files:** `core:src/{knowledge/observe.rs,knowledge/reducer.rs,cognition/policy.rs,population/opportunities.rs}`, `core:tests/knowledge.rs`.

- Policies see their own body/obligations/preferences and admitted epistemic view, never raw remote truth. Knowledge alone writes personal trust/reputation estimates; social emits objective interaction facts. Actual outcomes/testimony update learning; injected observations alone cannot close S2 learning.
- Background opportunities derive from actual eligible people, resources, workload and contact exposures. When a rule needs a specific actor, select/refine before executing it. Preserve opportunity denominators and exclusion reasons. Future innovation hooks admit unseen ordinary participants; do not implement rich invention or assign a famous winner retroactively.
- Test that separate carriers of two prerequisites do not imply one eligible expert, and that moving the sole carrier removes the source capability. Record ordinary opportunity/refinement rates by eligible exposure; a controlled attempt can fail after refinement without acquiring a retrospective success story.
- Test hidden-world perturbations, stale reports, no feasible action, technical-capacity pause/rollback and opportunity-preserving retry and retained obligations across memory compaction. Compare 64/128/256 memory budgets as model sensitivity; diagnostic retention must instead preserve exact parity.
- **Check:** `cargo test --manifest-path next/Cargo.toml -p society-core --test knowledge`.
- **Evidence/exit:** observation→estimate→choice and opportunity→refinement traces without attention-based privilege or invented memories.

- **R7 continuity:** knowledge-owned private intentions persist across policy calls; declared observed review conditions admit reconsideration. Test stable-context oscillation versus a newly perceived interruption. Distinguish promised care/norms/claimed access from actual physical reservations; support a declined future promise with real unmet care and no hidden remote trust change. These witnesses qualify a declared policy, not universal human motives.

## T11A — General ideas, proposals and known-action projects (S2 / early G23/G25)

**Depends:** T11, T04 and declared T05 repertoire scope. **Files:** `core:src/knowledge/ideas.rs`, `core:src/cognition/candidates.rs`, `core:src/social/{proposals,commitments}.rs`, `core:src/projects/{mod,graph}.rs`, `core:src/institutions/practices.rs`, `core:tests/{ideas_projects,proposal_timing}.rs`. **Interfaces:** `propose_candidates(view: PersonalView, budget: AttentionBudget) -> CandidateSet`; `plan_project(view: AdmittedProposalView) -> Result<ProjectPlan, DomainError>`; all mutations commit through the existing journal.

- Register perceived concern/aspiration, immutable candidate version, originator/contributors and evidence access. Begin with alternatives among known shelter, gathering, care, sharing and travel operations; no magical discovery engine or global culture inventory. Task executors arrive in T12/T12A/T14 and must integrate before slice acceptance.
- Communicate at real contact/time; store particular responses, conditions and dissent. Social owns voluntary commitments; projects references them and owns task dependencies/status. Minimal institutions/practices stores a sharing/coordination prescription, not every later office or government family. Prescriptions, accepted promises and actual hour reservations differ.
- Preserve private, proposed, adopted, paused, attempted, completed-for-purpose, abandoned and revised cases. Test a useful unoriginal idea, rejected improvement, attractive failed idea, interrupted project, partial work, wrong feedback attribution and an unresolved unsupported concept. Unheard proposal changes no recipient; predicted supporters do not reserve real labor.
- Respect prospective ordering: proposal delivery/response at H+1 can first influence later task admission. Inject a late journal fault across proposal/commitment/project/evidence and verify exact retry; no rolled-back lesson. Required individual origination/negotiation refines before the event, never after selecting successful ideas.
- **Checks:** `cargo test --manifest-path next/Cargo.toml -p society-core --test ideas_projects --test proposal_timing`; initial record fixtures plus later T12/T12A/T14 production-path reuse. Identical observer labels and unobserved hidden-state changes cannot alter actor candidates; changed delivered evidence may.
- **Exit:** G23 early subset and G25 sharing/coordination subset with explicit source/attention assumptions; integrated executor and empirical claims remain open until subsequent tasks/T16. Active commitments cannot be evicted for search budgets; unsupported consequential admission gives a disclosed coverage stop, not a fabricated failed experiment.

- **R7 terms and permission:** records distinguish immutable communicated terms, private interpretation, expressed acceptance and actual reservation. Changed contribution/destination/burden needs a new response; deadlines release only unspent allocations. Test mutual waiting, absent helper, late organizer knowledge, pending amendment save/restore and no inherited personal consent. Minimal limited-use grants reference target/action/time/quantity and actual grant/revocation evidence; inventory custody remains separate from claimed rights.

## T12 — Real work, inventory and provisioning (S2 / G03, G06)

**Depends:** T09–T11 and T11A. **Files:** `core:src/{inventory/lots.rs,inventory/transactions.rs,subsistence/acquire.rs,subsistence/intake.rs,population/work.rs}`, `core:tests/provisioning.rs`.

- Execute reached acquisition with actual work, skills, capacity and stock. Background blocks consume bounded eligible worker-hours, not a population productivity multiplier. Detailed/background demands reserve the same resources from a common starting state.
- Verify extraction→lot→processing/carrying/transfer→intake and all losses once. Zero work yields no new acquisition; existing admitted food and explicit transfers may feed nonworkers. Shared requests 8/4 kg from 10 kg receive 20/3 and 10/3 under the declared arbitration policy; integer animal take uses recorded eligible-attempt draws.
- Promotion transfers reserved work, custody and remaining interval exposure without duplicate labor or calories. Failed transfers restore both representations. Actual attempt costs/returns update only authorized knowledge; rolled-back work teaches no success.
- **Check:** `cargo test --manifest-path next/Cargo.toml -p society-core --test provisioning`.
- **Evidence/exit:** physical ledgers and individual/background person-hour budgets; potential habitat yield cannot stand in for consumed food.

- **R6 integration:** depend on T11A for production project admissions. Demonstrate one proposed known-action gathering/sharing project with real dissent/commitment and no duplicate labor or material. Project completion reads executor receipts, never grants output itself.

- **R7 use and handover:** consume/carry/borrow/transfer receipts retain the actual scoped grant and physical custody change where represented. A shared affiliation, death, empty shelter or second claim cannot duplicate or automatically redistribute goods. A normative refusal is not a collision wall; only supported actions and consequences execute. Existing proportional competition is an accounting abstraction, not a universal cultural sharing rule.

## T12A — Nomadic camps, portable shelters and contained heat (S2 / G20, early G21)

**Depends:** T06–T12 and T05's declared exposure/material scope. **Files:** `core:src/structures/{mod,registry,camp,thermal}.rs`, `core:src/inventory/materials.rs`, `core:src/people/exposure.rs`, `core:tests/{camp_lifecycle,thermal_exposure}.rs`, synthetic V8 camp fixtures. **Contracts:** `plan_assembly(view, actor, kit, site, duration) -> Result<StructurePlan, DomainError>` and `plan_exposure(view, forcing, duration) -> Result<ExposurePlan, DomainError>`; plans commit through the existing hour journal.

- Start with a tiny scenario-declared shelter vocabulary and known construction/ignition abilities; not all nomads inherit all techniques. Register structure/kit/placement/site separately. Use actual footprint/capacity, components/condition and referenced material lots; defer rich styles, geology/mines/wells and interiors.
- Gather finite resources, reserve real assembly/repair/dismantling hours and transfer lot custody exactly once. Kits have mass/bulk; relocation carries them at actual travel cost. Fixed hearth/well/site remains behind. Packing/reassembly retain the portable assembly StructureId and kit lineage, close/open PlacementIds and never duplicate the old shelter; salvage retires it and future new construction receives a linked new ID. Abandonment preserves remaining geometry/material.
- Couple declared weather, wetness, wind, occupancy, cover condition and finite-fuel contained hearths to exposure with explicit units/intervals. Account fuel consumption/heat loss and ventilation/hazard limits; no blanket warmth/survival boost. Distinguish source-supported calculations from synthetic engineering fixtures. Full landscape fire spread remains S5. Apply architecture R5 prospective timing: completion/arrival/ignition at H+1 gives no preceding-hour shelter/heat, and only available reserved fuel supplies covered heat duration.
- Water collection withdraws actual reachable source water into portable storage with capacity/time/quality. Shelter supplies neither water nor food. New wells remain later; any scenario-initial water infrastructure must have declared supply/stock and compatible scope, not a perpetual free-water object.
- **Checks:** `cargo test --manifest-path next/Cargo.toml -p society-core --test camp_lifecycle --test thermal_exposure`. Known-answer material/fuel/water ledgers; no worker/no material/no ignition/no fuel/no capacity negatives; failed erection rollback; roof-at-H versus roof-completed-at-H+1, boundary arrival/ignition and fuel-exhaustion exposure; wet/leaking shelter versus dry intact counterpart; overload/refused occupancy; disassembly with salvage loss; abandoned-site return after elapsed weather; camera/save/chunk-order variants; mixed/detailed occupants share exclusive person-hour and location budgets.
- **Evidence/exit:** G20 declared-context results and early G21 lifecycle subset, original failed fixtures, uncertainty/sensitivity and T05 qualification limits. Source gaps mean INCOMPLETE empirical scope; they do not justify coefficients tuned to make the band survive. Later T13/T14 integration tests dependent care, loaded travel and camp return.

- **R6 integration:** an idea may vary a supported shelter parameter or repair plan using fallible length/material/work estimates; true execution consumes actual amounts. Compare measured estimate with actual result without granting written numerals or structural theory. Unsupported geometry cannot produce a false collapse lesson. G24 early scope covers known techniques only; broader grammar/structural certification remains S4/S5.

- **R7 small shelter subset:** proposed `core:src/structures/{interfaces,spaces,maintenance}.rs`, `core:tests/structure_interfaces.rs` alongside existing camp tests. A scenario-admitted added bay receives its own assembly ID and material allocation; host/component alteration retains its existing ID. Zero annexes remains valid. Test fixed remnants when packing, one shared allocation versus two abutting components, coarse space/access conflict, local patch versus untouched damage, hidden defect versus observed leak, and prospective repair benefit. Full masonry dependencies, rich interiors and complex annexes remain S5c.

## T13 — Care, feeding, reproduction and death (S2 / G06, G08)

**Depends:** T12/T12A and declared T05 biology/exposure. **Files:** `core:src/{social/care.rs,social/partnership.rs,people/reproduction.rs,people/mortality.rs,population/lifecycle.rs}`, `core:tests/life_course.rs`.

- Couple actual eligible parents/contact, conception, gestation, lactation and age-compatible infant intake. Nursing debits donor resources/capacity, reserves time/location and credits infant once; distinguish milk export from maternal production costs. Test depleted/absent donor, incompatible food, duplicate receipts and mid-transfer failure.
- Background work/care/reproductive eligibility share the hourly budget. Retain pregnancy/dependent/caregiver state needed for future transitions; refine before a particular parent, dependent or relationship outcome requires individual identity. Aggregate event counts must debit eligible strata exactly and preserve anchored membership, never create free babies/caregivers.
- Test caregiver death, competing obligations, separation during pregnancy, maternal-boundary outcomes, dead anchors and no eligible partners. A selected historical person dies by the same rule. Birth/death updates every affected count/reference atomically; reserve/resource transfers survive refinement.
- **Check:** `cargo test --manifest-path next/Cargo.toml -p society-core --test life_course`.
- **Evidence/exit:** synthetic hazard precision/alpha registered first, exposure denominators, feeding/care conservation and production learning. Empirical physiology remains G08/G10-qualified.

## T14 — Travel, communication and group continuity (S2 / G07, G14)

**Depends:** T13 and geometry/knowledge. **Files:** `core:src/{movement/routes.rs,movement/step.rs,social/membership.rs,social/parties.rs}`, `core:tests/mobility.rs`.

- Physical travel pays within-cell distance, terrain/load/time and care costs. Membership never teleports or copies people. Local departure/join/refusal/split/reunion precede generation testing; rich politics remains later.
- Mixed encounters refine participants before identity-specific interaction; transfer obligations, cargo and elapsed/reserved work. Background relocation cannot move remote workers/caregivers instantly. Refuse incompatible demotion while an unresolved journey/relationship requires retained detail; capacity handling stays explicit.
- Test solitary departure, blocked path, delayed reunion, caregiver death away, declined entry, mixed cargo transfer and failed return. Communication spends contact/attention and transfers an actual retained report; no contact means no testimony. Travel/communication outcomes feed later personal decisions without skill or resource grants.
- **Check:** `cargo test --manifest-path next/Cargo.toml -p society-core --test mobility`.
- **Evidence/exit:** actor/block before-and-after ledgers over 32 seeds and 30–365-day witnesses; no unaccounted absorption, invented past or narrative rescue.

- **R5 addition:** include loaded portable shelter, a dismantling delay, carrying refusal, new placement, abandoned original site and return. Traveling companions cannot occupy both camps; no remote hearth heat or instant transfer of a fixed structure.

- **R6 integration:** movement and communication execute admitted proposals/projects; a refused camp move leaves dissenters physically where they are unless they later choose or are subjected to a separately modeled action. Proposal, affiliation and relocation remain distinct. Later coercive projects are outside the early slice; nonviolent alternatives and rejection already work.

## T14A — Early meaning, ritual and learning without schools (S2 / early G26)

**Depends:** T11A/T14 and declared T05 source-qualified repertoire. **Files:** `core:src/knowledge/{meaning,transmission}.rs`, `core:src/social/practices.rs`, `core:tests/meaning_transmission.rs`, early `next/scenarios/v10_ideas_bands.json` fixtures. **Interface:** `plan_transmission(view: ContactView, content: KnownContentRef, duration: DurationHours) -> Result<TransmissionPlan, DomainError>`; knowledge alone commits recipient interpretations through the hour journal.

- Add a tiny scenario-declared set of oral teaching/story/ritual practices with participants, contact, attention, material and person-time requirements, and private interpretations. These are inherited starting capabilities, not rediscovered from blank minds. Separate observed facts, remembered account, attributed author and public claim; unknown motive stays unknown.
- Transmit a known shelter/measurement procedure and an interpretation through actual contact; acquisition is not mastery, consent or proof of truth. Include mishearing, missing process information, absent teacher, different audience response and carrier loss. Practical capability without correct explanation stays possible.
- Execute a selected meaningful gathering with real time/cost, optional/contested participation and care obligations; attendance is not endorsement. No ritual/teaching/story automatically grants cooperation, health, fertility or correct beliefs. Named values affect choices only through qualified knowledge/policy mechanisms, never physics.
- **Check:** `cargo test --manifest-path next/Cargo.toml -p society-core --test meaning_transmission`. Witness an unheard story, false attribution without rewritten event truth, reluctant participant, no-attendance response, low-cooperation gathering, interrupted dependent care, source loss/relearning and save/rollback/camera parity. Existing T12A timed shelter benefits remain prospective.
- **Exit:** early G26 subset with declared learning/meaning assumptions and evidence gaps; T15 exposes origin/claim/result differences. Schools, writing, formal philosophy/sociology, full religion, complex institutions and rich cultural lineages remain later. No school/urban benchmark gates early thinking.

- **R7 understanding:** the delivered content ID is not a global interpreter. The tiny initial spoken/gestural/demonstrated repertoire may differ by recipient. Test partial/incorrect uptake, costly repeat/point/demonstration and separate acknowledgment, no instant skill, no sender access to hidden comprehension, and a willing helper acting on a mistaken known destination. Rich grammar and language evolution remain later.

## T15 — Native inspectors and independent history selection (S2)

**Depends:** T14/T14A. **Files:** `ui:src/{map,inspectors,history}.rs`, `core:src/{diagnostics/traces.rs,persistence/archive.rs}`, `ui:tests/observers.rs`, `core:tests/history_neutrality.rs`.

- Render physical map, people, households/background strata, action/care/knowledge and evidence drill-down. Label detailed, anchored-background and aggregate-only views accurately; unknown past and unretained events stay explicit. Clicking a block cannot conjure biographies or trigger causal refinement.
- Store manual/automatic history-selection policy separately from resolution. Retaining a story does not reserve survival, fertility, influence or invention. Death remains visible; ordinary unseen participants remain eligible. Test an all-detailed band with only a few recorded histories: unrecorded members retain their required detail and ordinary opportunities. Narration reads committed evidence only.
- Bound at most 32 selected people × 32 traces plus global 8 MiB, 10,000 recent events and provisional 1 GiB archive quota; required causal obligations are separately retained/countable. Archive failure cannot falsely acknowledge a durable save.
- **Check:** `cargo test --manifest-path next/Cargo.toml -p society-ui --test observers`; `cargo test --manifest-path next/Cargo.toml -p society-core --test history_neutrality`; `cargo run --manifest-path next/Cargo.toml -p society-ui` for a recorded native walkthrough.
- **Evidence/exit:** eight one-year G11 comparisons plus the registered G16 band scenarios (32 seeds × two years), camera/history/diagnostics variants with identical causal digest and opportunity counters, native screenshots and pause/queue measurements. Exercise entirely detailed and eligible mixed bands; G16 cannot pass on UI fixture markup alone.

- **R5 addition:** implement continuous zoom with 0.25/4/64/1,024 m per logical pixel bookmarks, fit/selection/follow, proportional pan and local scale bar. `ui:tests/map_scale.rs` checks view transforms, hit targets versus true footprints and follow continuity. `core:tests/camera_parity.rs` compares identical causal digests for all view modes, tile order/eviction and render/no-render. Present compact camp/structure material/use records; do not build the deferred regional generator. Run these two test targets plus a native close-to-overview walkthrough.

- **R6 addition:** show perceived concern, idea/version, proposed actions, particular responses, work committed/performed, actual results and interpretations as separate connected records. Link originator/adaptor/teacher/sponsor/participants without inventing names. Government/style labels are read-only supported descriptions; changing observer labels must preserve causal digest. Later actor endonyms affect only people who learn/interpret them.

- **R7 product owner:** implement the bounded [observation/intervention design](PLAYER_OBSERVATION_AND_INTERVENTION.md) through proposed `ui:src/{episodes,perspective,interventions}.rs`, `core:src/runner/interventions.rs`, `ui:tests/episodes.rs`, `core:tests/interventions.rs`. Read-only preview/perspective/filter/tone; explicit paused branch creation and idempotent typed stock/forcing/condition edits through existing executors. Five visible episode cards are a presentation budget with remainder/archive access. Follow continuity covers death, affiliation change, restored selection and known retained related entities.
- **R7 checks:** native recorded G27 walkthroughs plus `cargo test --manifest-path next/Cargo.toml -p society-core --test branch --test interventions`; UI episode/perspective/alert controls and exact digest parity. Test cancelled edit, wrong/stale child RunId, double application, before/after replay and missing ancestry. No-op branch normalized parity differs from expected diverging intervention branches. Partial unsupported catalogue stays visibly unavailable and cannot count as implemented scope.

## T16 — Band generations, approximation and selective history (S2 and S2H closure)

**Depends:** T09–T15 including T11A, T12A and T14A, locked claims and T05 registration. **Files:** CLI gate/ensemble/benchmark modules, scenario manifests, `core:tests/{generations,resolution_comparison}.rs`. G00–G13 retain their defined scope; G13 rich innovation remains later, not a fake completed task.

- Run the same engine's fully detailed W1 comparator through G06–G10 with 32 calibration and 64 held-out seeds (1000–1063), three regimes, 120 years. G09 requires ≥48/64 suitable runs alive with living generation-three descendants and zero invariant failures. Every capacity stop makes that suitable set INCOMPLETE: rerun the full fixed set at larger engineering capacity with unchanged biology or explicitly preregister revised scope. Do not demote comparator people to evade its registered contract; adaptive band configurations are separately declared, not substitutions after a failure.
- G10 needs independent empirical evidence and predeclared intervals; G09 survival cannot close it. Retain unsuitable outcomes, all failures and Wilson intervals. Run the declared 384-run initial sensitivity design and the affected G00–G12 regressions; actual W1 G12 includes five ten-year runs and separate 120-year retention evidence.
- Mixed demographic renewal uses declared count/exposure metrics; coarse age turnover cannot claim known generation-three ancestry. G09's genealogy criterion stays with the detailed comparator where parent links exist. An all-detailed band and a qualified mixed band are both supported configurations of one model.
- **G14:** band-scale production refinement/demotion, births/deaths, care/cargo and injected faults preserve exact exclusive counts and tracked quantities. Include 32 seeds and 1,000 no-time switch cycles. **G15:** V6 uses 32 paired seeds × two years, followed by qualified longer renewal tests, to compare detailed/eligible-mixed bands on survival/fertility, nutrition tails, care deficits, labor, movement, contact and skill opportunities. Preregister tolerances and uncertainty; matching mean population alone fails adequacy. Unacceptable error rejects the affected approximation, favors retained detail or finer strata/triggers, and cannot be hidden by coefficient tuning. No minimum coarse fraction is an acceptance condition.
- **G16:** camera, selection and history policies leave causal state, resolution decisions and opportunities unchanged. Run band-scale scarcity, dense local contacts, sole-carrier loss, migration and refinement bursts; retain ordinary-origin successes and failures without narrative privilege. Measure actual W1/band throughput, p95 step/pause, RSS, queues, archive growth and frame rate. The detailed comparator and mixed variants use one executable, one clock and the same ownership interfaces.
- **Commands:** `cargo run --release --manifest-path next/Cargo.toml -p society-cli -- gate --gate G09 --manifest next/scenarios/v3_generations.json --out next/evidence/g09/review-01`; `cargo run --release --manifest-path next/Cargo.toml -p society-cli -- gate --gate G15 --manifest next/scenarios/v6_bands.json --out next/evidence/g15/review-01`; analogous G14/G16 outputs are registered first. `cargo run --release --manifest-path next/Cargo.toml -p society-cli -- benchmark --workload W1 --manifest next/scenarios/v3_generations.json --out next/evidence/g12/review-01` measures only the scoped band-network workload.
- **Exit:** review exact evidence and failed cases. S2 exit remains blocked while its declared empirical scope is incomplete; S3 also requires applicable S2H/G15 acceptance. S2H qualifies band-scale approximation and history within the existing model, not an urban retrofit or second engine. Passing G14–G16 establishes only their scoped accounting/error/observer claims. Distant scale studies are outside this task sequence and cannot delay these band milestones. No later technology, hidden aggregation or celebrity exception repairs a broken earlier gate.

- **R5 addition:** include T12A in dependencies and run G18/G20 plus G21 early scope before S2 exit; include structure count/material storage and view transitions in W1 measurements. V8 fixtures complement existing V2/V3 without changing their population, seed, horizon or G09 thresholds. G19 regional imports/generation, extended G21 and G22 larger domains remain later.

- **R6 addition:** require T11A/T14A and scoped G23–G26 early witnesses using V10; retain existing V3/G09 seeds/population/horizon/thresholds. Preregister the changed cultural time/learning scope for G10, qualify its empirical limits, and include candidate/project/carrier storage in G12. Passing early subsets never certifies vaults, states, raids or all formal traditions.

- **R7 integration:** require G27 first-slice product evidence and the new G20/G21/G23/G24/G25/G26 negative witnesses at their declared early scope. Keep all original model samples, G09 thresholds and G10 research requirements unchanged. Constructed showcase fixtures cannot be substituted for validation seeds or used to claim natural frequencies, recovery guarantees or model accuracy.

## Documentation and handoff

After every substantive task or failed experiment, update `PROJECT_STATE.md`, affected architecture/population/assumption records, decisions, roadmap and review history in the same change. Evidence uses exact tested revision or uncommitted diff digest; preserve failed artifacts and new run IDs. The Rust checker verifies structure and links, not empirical truth. Local file decomposition and container choices remain executor decisions inside accepted contracts; changes to language, headcount ownership, information loss, temporal resolution, observer neutrality or gate thresholds require a recorded contract decision and affected-gate rerun.

The exact next action after separate S0 authorization is to read current state/instructions, verify the isolated checkout and preservation boundary, then execute T01. The first reviewable milestone is S0's deterministic, failure-atomic, saveable Rust core with native/CLI parity and exact W0 mixed-population transfers. The first product milestone is functioning bands with adaptive detail and selective history, supported by a small detailed comparator. Nothing in this plan implements or validates a city or a historical simulator.
