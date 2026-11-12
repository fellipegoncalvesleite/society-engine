# Architecture and modeling decision records

As of 2026-10-07. Records preserve dated planning decisions, not implemented or independently accepted behavior. **Revision 2 current decisions are ADR-014–018 plus compatible prior contracts; superseded R1 records remain below as history.** The user delegated the recommendation and authorized this documentation. Later implementation remains a separate action. Detailed contracts have one owner in [architecture](ARCHITECTURE_AND_MODEL.md); [strategy](STRATEGY_AND_LANGUAGE.md) owns workload and language comparisons; [validation](VALIDATION.md) owns gate thresholds. This register preserves rationale and rejected alternatives, rather than duplicating those specifications.

Source IDs R/OLD/X/A/D/C are defined in [inputs](INPUTS_AND_RECONCILIATION.md); F IDs and exact revisions in [audit](REPOSITORY_AUDIT.md); H/AH/RB-H in [human research](RESEARCH_HUMAN_EVIDENCE.md); E/A-E/A-D/RB-E in [research](RESEARCH_AND_ASSUMPTIONS.md); T in strategy. Every decision below was made on 2026-10-07. Current scope: Rust/native hybrid population; the TypeScript and universal-person selections below are historical, not competing current instructions. Future revisions append a supersession record with a new stable ID; do not rewrite a rejected alternative out of history.

## ADR-001 — Replace the authoritative engine

| Field | Record |
|---|---|
| Decision | Choose REBUILD as the destination, preserving legacy evidence and concepts. |
| Status | Superseded in rationale by ADR-018; REBUILD destination retained after USER-R2. |
| Context | The accepted aggregate demographic/knowledge authorities cannot supply identifiable people with causal lives merely through a new UI. |
| Requirements | R01–R14, R28, R31–R36; C03–C05. |
| Options | Refine the current band engine; clean replacement; temporary new-runner UI transition toward replacement. |
| Evidence and source IDs | Accepted `80bb005f6bf9856720ac07d3acbae9e4a57c677f`: `agents/types.ts:2708`, `demography.ts:545`, knowledge-carrier projection; audit causal paths and exact line counts. Current user requirements outrank prior repair-only directions. |
| Selected option | Independent person-authoritative engine with staged proof; temporary runner/UI coexistence only for transition. |
| Rationale | Population, labor, care, cognition, movement, fission, saves and inspectors would otherwise carry simultaneous incompatible meanings. The boundary is semantic, not a line-count threshold. |
| Assumptions | Individual agency is non-negotiable; the missing Rebuild Direction notes do not reverse it; no unaudited branch already satisfies the requirement. |
| Tradeoffs | Re-earn useful working behavior and calibration; avoid long-lived dual authority. Keep old saves in the old application and reference evidence intact. |
| Affected modules | All new simulation ownership and read models; no source edits now. |
| Validation | S0–S2 replacement-value evidence; compare retained invariants, not legacy output identity; G00–G12 within their stage scope. |
| Rejection/revisit criteria | A credible refinement prototype proves individual ownership without pervasive dual semantics; new evidence changes core requirements; audit discovers an already accepted person model. |
| Superseded decision | None in this register. Supersedes old refinement-first planning only for the proposed future; historical accepted code remains accepted within its own scope. |

## ADR-002 — One authored language and bounded browser workbench

| Field | Record |
|---|---|
| Decision | Use TypeScript for all new simulation, UI logic, normal tests, tools and migrations. |
| Status | Superseded by ADR-015: Rust/native selected after USER-R2; original TypeScript reasoning retained as history. |
| Context | Existing product is a browser map/inspection workbench plus worker and headless simulation; user supplies no exact hardware/scale budget. |
| Requirements | R01, R19, R25, R27–R28; A-D02. |
| Options | TypeScript/TSX; Rust with Rust UI; C# with Blazor. Mixed-language engine/UI violates the brief. |
| Evidence and source IDs | T01–T05 official capability documentation; actual legacy worker/runner seams. No comparative benchmark. |
| Selected option | Strict TypeScript, shared causal runner in browser worker and headless host; W0/W1/W2 provisional scenarios from strategy. |
| Rationale | Fits observed UI/offline needs and preserves a simple debugging/deployment model while semantics, not measured CPU limits, are the established blocker. |
| Assumptions | W1 is a useful initial envelope; browser/offline-first direction is appropriate; dependencies are separately inventoried. |
| Tradeoffs | Runtime aliasing, garbage collection and snapshot copying require discipline/profile evidence; Rust would improve allocation control and ownership checks at greater tool/UI migration cost. |
| Affected modules | Entire proposed `next/` package including TSX, tests, service-worker logic and benchmark scripts. |
| Validation | S0 worker/headless feasibility and allocation proxy; G12 with real S2 workload before throughput claims. Pin/test actual dependency/runtime versions in S0. |
| Rejection/revisit criteria | Required platform/scale changes or W1 fails after bounded profiling-led fixes; do not silently add another authored language. |
| Superseded decision | None. Keeping the existing language does not mean retaining the existing state model. |

## ADR-003 — Individual authority and domain-owned mutation

| Field | Record |
|---|---|
| Decision | Stable people are authoritative; each mutable fact has one domain owner and groups are explicit relations/projections. |
| Status | Superseded by ADR-014 for population authority; one writer per fact remains required. |
| Context | Person identity must survive birth/death, joining/leaving, travel and knowledge transmission. Shared mutable copies risk phantom people, resources and beliefs. |
| Requirements | R04–R14, R22–R23, R28; C04–C05. |
| Options | Band population with decorative people; person objects owning all state; dense physical columns plus sparse domain stores. |
| Evidence and source IDs | User identity requirement; audit aggregate limitations; H03/H10/H13 support context-sensitive relations, not a universal group ontology. Independent review AR01/AR02 exposed duplicate proposed epistemic/lot writers and was resolved. |
| Selected option | Stable non-reused IDs, hot physical columns, sparse ties/memories. `people` owns bodies/position; `knowledge` alone owns epistemic state; `inventory` alone owns extracted lots; `social` owns objective interaction/relationship facts and affiliation/commitments; personal trust/reputation/familiarity estimates belong solely to knowledge. |
| Rationale | Separates physical truth, knowledge and social interpretation without competing counters. Person-held lot IDs are references, not copied quantities. |
| Assumptions | Relevant local networks can be queried with bounded spatial/sparse indices; affiliation and residence remain distinct. |
| Tradeoffs | More explicit transaction interfaces; no arbitrary cross-module writes or implicit group population transfer. |
| Affected modules | People, social, knowledge, cognition, inventory, ecology, runner and read models. |
| Validation | G00/G02/G03/G07: population from living IDs, no duplicate body/lot, stable references, no unseen state in policy, lineage and cargo through group transitions. |
| Rejection/revisit criteria | Layout may change after profiling while identity/ownership contracts remain; changing authority requires a superseding decision and migration tests. |
| Superseded decision | None. Legacy aggregate ownership is retained only in archived evidence. |

## ADR-004 — Physical units and atomic hourly scheduling

| Field | Record |
|---|---|
| Decision | Integer-hour human runner, explicit daily ecological/reproductive processes, 365-day year, whole-hour atomic commit. |
| Status | Retained with ADR-014: common hourly schedule includes background batches; calendar/atomicity unchanged. |
| Context | Legacy unit and coverage corrections show that tile counts, sample counts and unknown periods cannot substitute for physical distance/time. Partial phase failure also threatens replay. |
| Requirements | R20–R24; D03/D05/D06; A-D01/A-E04. |
| Options | Reuse legacy 360-day conventions; variable display-driven timestep; fixed physical schedule with multi-rate processes. Per-phase commit versus reversible outer-hour transaction. |
| Evidence and source IDs | Accepted DIAG exposure correction; SCALE-1 lessons; H01 description requirements. Calendar/tolerances are engineering conventions, not empirical findings. AR03 identified incomplete proposed rollback. |
| Selected option | Architecture §§5–6 units/order; common-start shared-demand resolution; reversible write set covers domain state, RNG, IDs and scheduler; emit facts/archives only after success. |
| Rationale | Batch/step speed should not change biology; failed work must restore an exact committed state. Explicit ledgers expose creation, unit errors and double spending. |
| Assumptions | Hourly person action resolution and daily ecology suffice initially; paired half-step experiments challenge ecology accuracy. |
| Tradeoffs | Scratch journal and invariant costs; daily ordering is a model approximation; floating physical stores need disclosed numerical tolerances. |
| Affected modules | Core units/time, runner, all domain reducers, inventory journal, persistence and diagnostics. |
| Validation | G00–G05; injected faults after every phase, then retry; 12/24-hour ecology receives identical integrated external forcing and coefficients; state-dependent fluxes/hazards are recomputed at each step, with constant-state hazard composition checked independently. |
| Rejection/revisit criteria | Step-size effects exceed declared tolerance or scheduling biases material outcomes; redesign timing before calibration, never hide errors by widening tolerances after results. |
| Superseded decision | None; legacy 360-day evidence keeps its original calendar. |

## ADR-005 — Autonomous, narrow ecology before human coupling

| Field | Record |
|---|---|
| Decision | Begin with a finite seasonal terrestrial ecosystem: explicit hydrology, plant functional groups and animal cohorts. |
| Status | Retained for narrow independent ecology; no new validation. |
| Context | Human sustainability cannot be evaluated against counters refilled to meet demand or unvalidated shadow terrain. |
| Requirements | R15–R17, R20–R21, R29–R30; X-M02–M06. |
| Options | Static capacities; one organism per object; bounded stocks/cohorts driven by physical conditions. |
| Evidence and source IDs | E01 functional-group/cohort precedent and limits; E02 coupled water/vegetation; E03 limited movement associations; A-E01–09; legacy no-human and terrain-provider audit. |
| Selected option | S1 two plant groups, one herbivore and one predator, finite seed/live/edible/detrital stores, terrain/drainage/basin geometry, prescribed weather and explicit trophic fluxes. |
| Rationale | Small enough to account and challenge without pretending to reproduce all biomes. Human extraction later uses the same physical stocks. |
| Assumptions | Narrow scenario and selected source-qualified response curves; static terrain/prescribed atmosphere; omitted nutrients/fire/fish/disease matter for scope. |
| Tradeoffs | No full planetary climate, organism-level plants or universal habitat realism. Cohort compression must conserve quantities and bound approximation error. |
| Affected modules | World, ecology, resource queries, inventory boundary and scenario manifests. |
| Validation | G03–G05: no-human seasonal/drought/predator-removal runs, water/biomass accounting, recolonization without floors, parameter/source patterns and numerical refinement. |
| Rejection/revisit criteria | Initial empirical context needs omitted processes; ecological patterns require rescue floors; resolution/ordering artifacts dominate. Qualify added process or narrow claim before S2. |
| Superseded decision | None; does not resume or accept parked Task12 code. |

## ADR-006 — Care, provision and reproduction form one first slice

| Field | Record |
|---|---|
| Decision | Develop minimal social care/sharing/partnerships with individual survival and multigeneration reproduction in S2. |
| Status | Retained for detailed reference, extended by ADR-014/017 to qualified coarse provisioning. |
| Context | Newborns cannot survive on a population growth formula; actual acquisition, body reserves, timing, caregivers and labor must connect. |
| Requirements | R04–R10, R15–R17, R29–R30; AH05–AH13. |
| Options | Adults-only survival followed by free births; postponing all relations until culture; a coupled minimal life-course slice. |
| Evidence and source IDs | H04 age-specific mortality distinctions; H08/H09 care contexts and measurement limits; H13 partner availability; E04 travel energetics. None supplies a complete universal parameter pack. |
| Selected option | Person-hour work/care budgets, real extraction/held-food intake/transfers, conserved lactation/infant-feeding delivery, finite energy/water, age-specific biology, timed pregnancy/lactation, explicit caregivers and mobile residence. |
| Rationale | Survival is meaningful only when dependent support and reproduction consume finite resources and time. Minimal personal outcome learning belongs here, before rich invention. |
| Assumptions | Contextual hazard decomposition avoids double counting nutritional deaths; source age-specific birth rates and eligible conception opportunities remain different denominators. |
| Tradeoffs | Larger integrated S2 than a toy adult demo; rich kinship institutions and fission negotiations wait for S3. |
| Affected modules | People, subsistence, inventory, social minimum, knowledge, cognition and mobility. |
| Validation | G06–G10; absent-care and absent-labor controls, stored-food consumption valid, finite physiological delays, fertility/mortality synthetic oracles followed by qualified comparisons. |
| Rejection/revisit criteria | Missing source data blocks empirical claims; unexplained survival/fertility, compensating coefficients or unsuitable initialization reopen the exact mechanism. |
| Superseded decision | None; replaces a superficially linear plan that could postpone care until after survival. |

## ADR-007 — Bounded local cognition and finite generative innovation

| Field | Record |
|---|---|
| Decision | Use explicit perception, memory, preferences, feasible actions and learned outcomes; innovation is costly recombination within a declared finite material/action grammar. |
| Status | Extended by ADR-023–025: generalized ideas/projects and meanings retain ADR-014/016 refinement before individual-dependent outcomes. |
| Context | User requires individual agency and innovation without omniscience or a concealed historical technology schedule. |
| Requirements | R06–R07, R12–R14, R23; AH14–AH22, A-D04/A-D10. |
| Options | Global band research points; authoritative runtime LLM agents; explicit local policies and finite executable practices. |
| Evidence and source IDs | H05 social-learning model limits; H11/H17/H18 learning variation including children; H12 competing cultural-complexity explanations; H19 finite-recipe network model; real legacy practical-execution chain. |
| Selected option | Knowledge reducer owns observations/beliefs/skills; cognition reads personal views to select feasible actions. Actual attempts spend time/materials and yield evidence; effects require execution; transmission requires contact/attention and may fail. |
| Rationale | Reproducible causal explanation and offline operation; learning, possession, adoption and efficacy remain distinct. |
| Assumptions | Policy weights, decay and learning rates are explicit uncertain parameters; finite grammar bounds possible invention. |
| Tradeoffs | Cannot invent an arbitrary new physical law/tool outside representation; no universal age cutoff or population-to-complexity equation; stochastic novelty is not automatically effective. |
| Affected modules | Observation boundary, knowledge, cognition, social contacts, subsistence/craft executors and trace views. |
| Validation | Hidden-truth perturbations, absence of contact/material/executor, failure/partial benefit, loss/rediscovery, alternate learning rules; G13 plus first-slice learning witnesses. |
| Rejection/revisit criteria | Policies require global truth/rescue or source evidence contradicts a chosen learning mechanism; extend grammar only with executors and tests. |
| Superseded decision | None. No runtime LLM dependency is adopted. |

## ADR-008 — Reproducibility with an explicit scope

| Field | Record |
|---|---|
| Decision | Exact determinism is promised only for the same engine/schema/scenario/seed/commands/runtime/platform. |
| Status | Retained within fixed representation policy; native build/target/numeric scope replaces the historical JS/runtime reference. |
| Context | Concurrency, global RNG, iteration order and version drift can change histories; language choice alone does not solve them. |
| Requirements | R21, R24, R26, R29–R30; A-D12. |
| Options | Informal seed-only reproducibility; cross-platform bitwise promise now; narrowly specified deterministic runner with scoped extension after evidence. |
| Evidence and source IDs | Legacy runner/cache/RNG isolation audit; T01/T02 capabilities; engineering reasoning, no measured cross-platform equivalence. |
| Selected option | Versioned stream/counter RNG, fixed reduction/schedule order, canonical encoding, complete scheduler/RNG snapshots; parallelize independent runs only initially. |
| Rationale | A reproducibility claim needs every stateful input; diagnostic/UI observers cannot consume model randomness. |
| Assumptions | Host/runtime versions can be recorded and preserved; finite float error tolerances are separate from exact state replay. |
| Tradeoffs | Retain executable/config artifacts for old histories; wider platform support requires extra evidence. Keyed allocation must avoid ID/order artifacts beyond legitimate stochastic relabeling. |
| Affected modules | Core RNG, runner, persistence, headless/worker hosts and ensemble tools. |
| Validation | G01/G02/G05/G11: step partition, fresh process, interleaved worlds, save/restore, ID/order sensitivity, observers on/off. |
| Rejection/revisit criteria | First divergence proves hidden input or algorithm discrepancy; reduce claim or repair cause before accepting results. Extend cross-platform promise only after its own matrix. |
| Superseded decision | None. Historical seeds without their build/config do not become new-engine replay evidence. |

## ADR-009 — Bound storage honestly and stop at capacity

| Field | Record |
|---|---|
| Decision | Bound active/query/trace storage, preserve required causal facts, archive history under an explicit quota and pause at technical capacity. |
| Status | Superseded/extended by ADR-014/016: coarse counts and anchors permitted, retention independent of causal detail. |
| Context | Named humans, ties and centuries of facts cannot fit infinite history in finite RAM/disk. Silent eviction or growth suppression would change the model. |
| Requirements | R04, R25–R26, R28–R30; A-D06. |
| Options | Unbounded retention; anonymous compaction; explicit active-state bounds plus archive/stop policy. |
| Evidence and source IDs | User identity requirement; audit bounded-store/cache lessons; architecture review and science review memory/capacity findings. Caps are engineering choices, not measured human capacities. |
| Selected option | Architecture §14 owns exact caps/quota. Protect active kin/obligations. Policy-visible memory compaction is an explicit model event; observer-only retention has no causal effect. CapacityReached pauses without altering births/deaths. |
| Rationale | Prevent runaway state without disguising a different demographic or cognitive model. |
| Assumptions | Most detailed inactive episodes can become labeled summaries; preserving unlimited exact histories requires external retained archives. |
| Tradeoffs | Long runs may require export/storage or larger declared technical budgets; cognitive-cap sensitivity can reveal substantive model dependence. |
| Affected modules | Knowledge/social indices, people archive, diagnostics, persistence and UI capacity status. |
| Validation | G02/G09/G11/G12; memory-cap sensitivity, no active-reference loss, quota pause/restore, censored capacity results kept in all-seed ledger. |
| Rejection/revisit criteria | Storage cap erases needed state, changes survival invisibly or makes W1 impossible. Revisit budget/model scope explicitly; never count censored runs as demographic success. |
| Superseded decision | None. No infinite replay or constant-memory exact-history claim. |

## ADR-010 — Evidence events and read-only product projections

| Field | Record |
|---|---|
| Decision | Commit contemporaneous facts and bounded decision traces; UI/Chronicle are read-only views of those facts. |
| Status | Extended by ADR-015/016: native host and truthful coarse/history views; no observer-driven refinement. |
| Context | An attractive explanation written after a result is not evidence of the cause; legacy Chronicle has already needed qualification corrections. |
| Requirements | R23, R27, R29–R30; D13/D14/D18. |
| Options | UI-owned rules; prose-generated reasons; typed causal facts with expandable trace provenance. |
| Evidence and source IDs | Accepted DIAG coverage lessons; candidate Chronicle qualification is still candidate-scoped; H01 model transparency. |
| Selected option | Event IDs link perception/alternatives/rejections/action/draw/transaction/result. Aggregate anomaly → named people → physical event. A yielding worker pump applies pause at committed-hour boundaries; worker commands and immutable views drive person/band/map panels. |
| Rationale | Enables diagnosis of scarcity/death/migration/birth/animal decline/innovation without handing an observer control over the world. |
| Assumptions | Full traces sampled under declared bounded retention; facts outside coverage cannot be reconstructed as certain explanations. |
| Tradeoffs | Some questions remain unknown once detail is evicted; selected-person tracing consumes storage/transport but no model RNG. |
| Affected modules | Runner commit boundary, diagnostics, read models, TSX UI, worker protocol and archive views. |
| Validation | G11 exact observer parity; missing-coverage labels; actual person/event drill-down; stale query and command-idempotence tests. |
| Rejection/revisit criteria | Observer changes digest, explanation lacks event backing or UI exposes a second writer; repair before product acceptance. |
| Superseded decision | None. Objective events, personal/social memory and Chronicle remain separate. |

## ADR-011 — New schema and explicit persistence boundaries

| Field | Record |
|---|---|
| Decision | Use versioned validated snapshots and command logs for the new engine; do not fabricate people from old aggregate saves. |
| Status | Extended by ADR-014/016: snapshot exclusive ownership, anchors and reconstruction policy; unknown past remains unknown. |
| Context | Old cohorts contain insufficient facts to reconstruct individual ancestors or the histories the new model requires. |
| Requirements | R04, R23–R26, R31–R32; C04/C09. |
| Options | Pretend-compatible conversion; old app remains old-save reader; qualified terrain-only import creates a new scenario. |
| Evidence and source IDs | Audit demographic/save shapes; individual requirement; engineering identity/atomicity contracts. |
| Selected option | Old app preserves old saves. New envelope stores versions, scenario/parameter provenance, full committed state/IDs/references, RNG/schedule and checksums. Future map-only import must label new scenario origins. |
| Rationale | Truthful provenance and restore isolation are more valuable than fictitious continuity. |
| Assumptions | Required executable/config/archive artifacts remain available for promised replay horizons. |
| Tradeoffs | Users cannot continue an aggregate history as if it had always contained named people; migration maintenance is version-scoped. |
| Affected modules | Persistence, core IDs, runner, scenario loader and UI load errors. |
| Validation | G02 schema corruption, missing/duplicate references, unsupported versions, checksum failure, fresh-process continuation and quota recovery. |
| Rejection/revisit criteria | Evidence supports a narrower real conversion; add it with lost-information declaration and tested provenance. Never silently repair corrupt identities. |
| Superseded decision | None; no promise to migrate every legacy save. |

## ADR-012 — Separate verification, capability and empirical validation

| Field | Record |
|---|---|
| Decision | Prespecify distinct rule-conformance, calibration, demographic-capability and independent-pattern gates before progression. |
| Status | Extended by ADR-017 with G14–G17; G09 ancestry remains detailed-reference only. |
| Context | A surviving seed or passing fixture cannot establish credible ecology or society; tuning to one result can conceal wrong mechanisms. |
| Requirements | R08, R29–R30, R33–R36. |
| Options | One golden population curve; all-seed growth requirement; staged multi-pattern validation with failed/censored runs retained. |
| Evidence and source IDs | H01/H02 methodological support; DIAG discrepancies; H04/H12 contested generalization; research parameter backlogs. |
| Selected option | V0–V5 scenarios and G00–G13 gates; held-out seed/data separation where possible; numerical/sensitivity/ablation tests; explicitly provisional G09 product target distinct from G10. |
| Rationale | Multiple mechanisms must earn support separately. Environmental suitability is declared before human outcomes, not selected from survivors. |
| Assumptions | A narrow reference context can yield a qualified parameter/pattern pack; no hidden tuning on held-out outputs. |
| Tradeoffs | Research can block scientific stage acceptance even while engineering progresses; computational sample budgets limit precision and must be reported. |
| Affected modules | Scenario manifests, research registry, TS ensemble tools, diagnostics and stage reviews. |
| Validation | Full gate records include source/context, denominator, horizon, seeds, threshold/uncertainty, failure meaning, exact executable/config and evidence artifacts. |
| Rejection/revisit criteria | Unqualified parameters, circular evaluation, moved thresholds or capacity censoring invalidate the affected claim. Revise protocol openly, keep prior results and rerun the full declared set. |
| Superseded decision | None; old historical test PASS is not fresh new-model validation. |

## ADR-013 — Living state and documentation in every substantive change

| Field | Record |
|---|---|
| Decision | Root PROJECT_STATE plus linked canonical specs and append-only review/history are completion requirements for every substantive change. |
| Status | Retained documentation protocol; ADR-015 replaces the historical TS checker with Rust society-checks. |
| Context | Large historical bundles and multiple worktrees have made latest, accepted and proposed state easy to confuse. |
| Requirements | R02–R03, R31–R36; C06–C10. |
| Options | Rewrite historical portable bundles; create another transcript; compact state with one canonical owner per topic. |
| Evidence and source IDs | Current user explicit update contract; verified concise AGENTS.override precedence and baseline separation. |
| Selected option | Root owner for planning; new PROJECT_STATE and docs/rebuild; future next/AGENTS points to them and TS docs:check validates structural obligations. Preserve unrelated instructions unchanged. |
| Rationale | New agents can identify real status and required evidence before working, without mistaking a future spec for implemented code. |
| Assumptions | Future reviewers enforce content truth in addition to structural checks; active project moves carry this entrypoint and decisions. |
| Tradeoffs | Some documentation work accompanies experiments/failures; avoid approval for routine naming/helpers within authorized stages. |
| Affected modules | Documentation, future instruction entrypoint, review manifest and TS freshness checker. |
| Validation | Same-change state/spec/gate/decision updates, valid links, no false implemented/accepted statuses; this package's final preservation and consistency review. |
| Rejection/revisit criteria | Entrypoint becomes an unwieldy transcript or competing source; compact and link history, preserving rationale. Automation cannot certify empirical validity. |
| Superseded decision | None; supersedes historical two-portable-file packaging only for this authorized future plan. |


## ADR-014 — Hybrid population with exclusive ownership

| Field | Record |
|---|---|
| Decision | Represent detailed people alongside consequential local background units, with compact anchors for established identity. |
| Status | Selected R2 design, extended by R3/ADR-019 to every scale with adaptive detail; not implemented. |
| Context | The user wants a city-scale society without requiring a full personal simulation or biography for every inhabitant. |
| Requirements | R37–R39 update R04/R19/R22/R26/R29; prior physical/time/care/knowledge invariants remain. |
| Options | All-person runtime with less history; city scalar plus heroes; heterogeneous local background plus refinable individuals. |
| Evidence and source IDs | USER-R2; verified legacy band authority as reference, not a veto on aggregation; A-D13/14; H01/H02 method discipline only. |
| Selected option | N = background-exclusive counts + living detailed; anchors are subsets of their physical owner. Conditional present-state refinement before individual-dependent resolution. |
| Rationale | Reduces routine policy work while giving background activity physical/social consequences and ordinary emergence. |
| Assumptions | Joint retained state can support a useful bounded approximation; fidelity is not established by counts alone. |
| Tradeoffs | No exact biography/genealogy for anonymous residents; more complex transitions and approximation qualification. |
| Affected modules | Population, people, social, knowledge, inventory, runner, persistence and projections. |
| Validation | G14 exact count/material/time/anchor conservation and rollback; G15 detailed-reference/tail/carrier comparisons. |
| Rejection/revisit criteria | Coarse state erases active obligations, nutrition tails or skill overlap; refine or reject that abstraction instead of compensating coefficients. |
| Superseded decision | ADR-003 and universal-detail parts of ADR-009/011; original R04 interpretation, not original source text. |


## ADR-015 — Rust and a native desktop workbench

| Field | Record |
|---|---|
| Decision | Use Rust for all newly authored engine/UI/CLI/normal tests/tools/migrations; native egui/eframe product is the selected provisional delivery route. |
| Status | Selected engineering recommendation after explicit scale/language challenge; no measured speed superiority. |
| Context | Original TypeScript choice favored an assumed browser and small reference workload. Rust is retained as a provisional long-term native product choice; R3 defers large-city stress and does not claim bands require Rust. |
| Requirements | R01 one language; R19/R26/R27/R39 runtime, scale and usable inspection. |
| Options | Retain TypeScript/browser; Rust/native; C# product stack. Mixed Rust engine/TS UI violates the retained one-language constraint. |
| Evidence and source IDs | T03/T07/T08/T09 official Rust/native capabilities and T01/T02/T06 browser alternative; revision language review; no benchmark. |
| Selected option | Rust core plus Rust CLI/UI/checker crates, one causal thread initially and separate immutable view transport. |
| Rationale | Explicit memory/layout control and native runtime options fit a long-running simulation product; dependency/toolchain migration acknowledged. |
| Assumptions | Desktop-first is acceptable as a provisional architect choice; user has not explicitly required browser delivery. |
| Tradeoffs | Reimplement UI/toolchain and prove map usability; Rust does not itself guarantee conservation, determinism or scientific realism. |
| Affected modules | All proposed next/ code, Rust workspace, native host, UI, tests and documentation commands. |
| Validation | S0 native/CLI parity and pause proxy, W1/G12 band work; W2/G17 only at the distant S7 stage. Pin compiler/dependency versions later. |
| Rejection/revisit criteria | Browser becomes mandatory; native UI feasibility fails; equivalent measured workload favors a justified alternative. No guessed speed multiplier. |
| Superseded decision | ADR-002; language-specific TS/TSX commands in R1 are withdrawn, legacy source unchanged. |


## ADR-016 — Historical selection independent of causal detail

| Field | Record |
|---|---|
| Decision | Keep simulation resolution, identity continuity and historical visibility as separate axes. |
| Status | Selected R2 product/model contract, not implemented. |
| Context | Names and records cover only part of the society; background people still act and can matter. |
| Requirements | R38, R12–R14/R25/R27/R29; original all-biography assumption withdrawn. |
| Options | Only famous fixed agents act; detail follows camera; resolution follows causal need while recorded histories are observer-side selection. |
| Evidence and source IDs | USER-R2; A-D14/15; source papers supply no guarantee about a particular record-selection algorithm. |
| Selected option | Actual ordinary background opportunities can nominate refinement before outcome; retain known anchors and unknown-past labels; collective events need no invented hero. |
| Rationale | Avoids a privileged protagonist caste and counterfeit personal histories; records do not alter physics. |
| Assumptions | A bounded archive can preserve necessary causal references plus a selected narrative subset with explicit loss/coverage. |
| Tradeoffs | Some questions have only coarse or unknown answers; detailed actors need not be historically famous. |
| Affected modules | Population refinement, knowledge, history archive, UI/Chronicle and diagnostic schemas. |
| Validation | G16 exact camera/history neutrality, ordinary-origin failed/successful witnesses, pre-outcome selection and source-stratum exposure audit. |
| Rejection/revisit criteria | History selection confers survival/skill, camera changes outcomes, budget suppresses ordinary opportunities, or reconstruction is presented as observed past. |
| Superseded decision | ADR-009/010/011 universal-biography implications; their fact/projection/provenance separation remains. |


## ADR-017 — Qualify hybrid error before claiming city behavior

| Field | Record |
|---|---|
| Decision | Retain a small fully individual reference, add S2H and G14–G17, and distinguish performance proxies from functioning cities. |
| Status | Gate framework selected; R3/ADR-019 limits S2H to band-scale G14–G16 and defers G17 to S7. Approximation bands and urban packs remain unqualified. |
| Context | A cheap coarse census can match totals while losing caregiving, inequality tails, carrier loss or ordinary invention. |
| Requirements | R08/R29/R30/R33/R37–R39. |
| Options | Only compare total population; assume conservation proves fidelity; compare mechanism-level patterns/tails plus declared performance dimensions. |
| Evidence and source IDs | H01/H02 method guidance; A-D13–16; engineering arithmetic separates N/D/B/edges/transitions, not a timing measurement. |
| Selected option | G14 exact boundary laws, G15 registered pattern discrepancies, G16 observation/emergence controls; G17 is a deferred, later-specified consequential large-population workload. G09 lineage applies only where actually represented. |
| Rationale | Allows scale without hiding model changes or granting a false historical-validation claim. |
| Assumptions | Useful error criteria can be grounded in reference variability, empirical uncertainty and intended scope before tuning. |
| Tradeoffs | More qualification work; a throughput pass may coexist with rejected aggregation or incomplete city mechanisms. |
| Affected modules | Scenario manifests, population model, Rust ensemble/benchmark tooling and S2H/S5–S7 stage exits. |
| Validation | V6 matched band-sized ensembles now in the initial plan; V7/W2 is preregistered only at the distant scale stage, with real work and crisis cases. Retain all failed/censored runs. |
| Rejection/revisit criteria | Unregistered error bands, altered tails, invalid generation claims or cheap placeholder-only benchmark prevent progression/claims. |
| Superseded decision | Extends ADR-012 and old W2 assumption; S0–S2 remains a reference, not entire-scale proof. |


## ADR-018 — Retain REBUILD under the corrected brief

| Field | Record |
|---|---|
| Decision | Retain a rebuilt destination, but withdraw the claim that coarse/anonymous humans are inherently incompatible with the brief. |
| Status | Reassessed R2 recommendation, moderate confidence; no implementation started. |
| Context | USER-R2 makes refinement more credible than the prior all-person interpretation did; the strategic comparison must acknowledge that. |
| Requirements | R01/R02/R33/R37–R39. |
| Options | Refine accepted band engine with detailed overlay and conservative transitions; rebuild local hybrid authorities and re-earn evidence. |
| Evidence and source IDs | Audit accepted BandDemography/demography/knowledgeCarriers and terrain limits; USER-R2; revised strategy comparison. No refinement prototype measured. |
| Selected option | New hybrid-ready engine with staged proof; retain legacy concepts, assets and evidence after specific contract review. |
| Rationale | Exclusive mixed ownership, local heterogeneous care/knowledge, reversible refinement and qualified ecology still cross many legacy authorities; a small replacement has clearer semantics with no new-engine sunk cost. |
| Assumptions | Migration/revalidation savings outweigh new Rust/UI cost; this is engineering judgment, not a quantified delivery estimate. |
| Tradeoffs | Loses direct code/UI reuse; avoids pretending the old aggregate engine already supplies the requested local background/person transitions. |
| Affected modules | Replacement boundary, stage order, migration and strategic rationale; legacy work remains protected. |
| Validation | S0/S1/S2/S2H evidence and explicit retained regression concepts; no automatic old-save continuity. |
| Rejection/revisit criteria | A bounded refinement prototype demonstrates the same ownership/approximation invariants with lower migration cost, or new product constraints favor retaining the old engine. |
| Superseded decision | ADR-001 rationale superseded; REBUILD destination retained, not justified by line count or universal-person mandate. |


## ADR-019 — One population model, band-first delivery and adaptive detail

| Field | Record |
|---|---|
| Decision | Apply the same mixed-capable population and selective-history contracts from bands through kingdoms, with detail chosen by causal need; build functioning bands first. |
| Status | Governing R3 planning decision after USER-R3; no implementation or performance result. |
| Context | R2 correctly allowed active background residents but prematurely required a distant 200k benchmark in the initial plan. Universal semantics do not require a universal compression ratio. |
| Requirements | R37–R41; care/knowledge/conservation and observer independence remain mandatory. |
| Options | Force most people anonymous/coarse at every scale; build a person engine then replace it with a city engine; one mixed-capable engine with adaptive local detail and band-scale proof first. |
| Evidence and source IDs | USER-R3 priority and delegated judgment; A-D13–15; existing care/rare-carrier contracts explain why early bands often need individual detail. No comparative performance evidence or universal threshold. |
| Selected option | S0 shared owners/transfers, S2 functioning bands and all-person comparator, S2H qualified band-scale compression/history. Most/all band members may remain detailed. W2/G17 moves to distant S7 after S5/S6. |
| Rationale | Protects the first meaningful life/social loop, avoids premature scale work and retains a coherent route to larger societies without inventing a second population ontology. |
| Assumptions | Some routine activity can eventually be compressed with acceptable local error; unsupported aggregation must remain detailed. Detailedness is not fame, office or camera attention. |
| Tradeoffs | Small bands may obtain little speedup from aggregation; one mixed-capable boundary has modest upfront complexity, kept to exact small fixtures. City capacity remains unknown. |
| Affected modules | Population/history authority, architecture, roadmap, strategy/workloads, validation, initial tasks, research assumptions, project state and change rules. |
| Validation | Band acquisition/care/travel/learning/reproduction loop; W0 transfers; W1 detailed comparator; G14–G16 band-sized paired/adverse cases. No city benchmark blocks S0–S4. |
| Rejection/revisit criteria | Fixed coarse quota erases dependencies; city features delay bands; separate population authority appears at a larger settlement; historical anonymity triggers demotion. Refine design or reject the approximation. |
| Superseded decision | Narrows ADR-017 timing and R39 scale interpretation; removes R2 early W2/G17 matrix/budget obligations. Retains ADR-014/016, extends their scope and leaves ADR-015 provisional. |

## ADR-020 — One metric world and continuous camp-to-country views

| Field | Record |
|---|---|
| Decision | Metres own physical distance; continuous semantic zoom has four navigation bookmarks. |
| Status | Selected R5 planning decision; unimplemented, performance and usability unmeasured. |
| Context | The user needs intimate band observation and much wider geography without independent worlds or camera-driven life. |
| Requirements | R50/R51/R55; band-first R40/R41. |
| Options | Pixel-owned physics; separate close/strategic worlds; one metric world with semantic view levels. |
| Evidence and source IDs | User request; W10 technical references; A-D17, map architecture audit. |
| Selected option | One metric domain/frame contract; 0.25/4/64/1,024 m per logical pixel; initial 1 km index keys separate from ecology/rendering; W1 preserved. |
| Rationale | Consistent travel/identity and efficient presentation; later geography can grow without rewriting physical units. |
| Assumptions | Bookmark ergonomics and index partition are engineering choices; supported map extent remains measured, finite and manifest-owned. |
| Tradeoffs | Multiscale drawing lowers rendering cost but does not eliminate causal or persistent-state cost; no infinite world promise. |
| Affected modules | world/core/persistence; immutable map views; UI camera/index/cache; MAP_SCALE_AND_WORLD_GENERATION owner. |
| Validation | G18, current G12 and later G22; camera/no-camera causal equality; frame/unit and boundary cases. |
| Rejection/revisit criteria | Revisit default camera/index values if usability/profiling fails; changes to causal resolution require separate qualified decision. |
| Superseded decision | Extends ADR-004/009/010/019; W1 never becomes a maximum product extent. |

## ADR-021 — One versioned WorldPack for generated and real-world terrain

| Field | Record |
|---|---|
| Decision | Synthetic and imported geography use one versioned offline package with physical/provenance validation. |
| Status | Selected R5 planning architecture; regional generation/import deferred S5; no provider activated. |
| Context | Large coherent watersheds and real places need reproducibility, epoch/accuracy limits and offline play. |
| Requirements | R52/R53/R54 and R15–R17. |
| Options | Per-camera procedural tiles; live API during simulation; prevalidated immutable pack plus persisted causal deltas. |
| Evidence and source IDs | W01–W10, RB-W01–05; A-D18; source-specific limits in RESEARCH_WORLD_AND_MATERIALS. |
| Selected option | S1 small seeded physical fixtures; S5 domain-wide geography/drainage then regional detail/environment, offline adapters and source manifests. |
| Rationale | Tile order cannot move rivers; APIs changing cannot silently alter a save; one physical engine serves both map origins. |
| Assumptions | Large-scale geological/climate conditioning is a scoped model, not universal earth reconstruction; data gaps explicit. |
| Tradeoffs | Preprocessing/storage and source handling cost more than decorative noise; coarse evidence limits physical claims. |
| Affected modules | world/scenario/persistence; future importer/generator tools in Rust; map/research owners. |
| Validation | G19 provenance, CRS/datum/epoch/no-data, order invariance, basin/storage and open-boundary controls; G22 before larger release claims. |
| Rejection/revisit criteria | Reject unusable terms/coverage/datum or unqualified physics; replace provider through explicit versioned adapter; retain old pack for saves. |
| Superseded decision | Clarifies ADR-005 synthetic generation and ADR-008/011 provenance; does not resume Task12. |

## ADR-022 — Persistent structures and material life, beginning with nomadic camps

| Field | Record |
|---|---|
| Decision | Every instantiated structure has a stable core; material, use, importance and optional detail are separate. |
| Status | Selected R5 planning decision; early shelter/exposure parameters unqualified; no building simulation implemented. |
| Context | The user wants buildings to have histories and change function, with real local materials, while keeping nomads first. |
| Requirements | R54–R58 plus R47/R48 as existing event/view consumers. |
| Options | Decorative buildings; full interiors everywhere; persistent compact structures with mechanism-required detail. |
| Evidence and source IDs | B01–B09, RB-B01–05; A-D19/A-D20; early architecture gap review. |
| Selected option | S2 T12A minimal kits/shelters/camps, finite material/fuel/contained heat/water collection; S5 extraction/wells/richer buildings/reuse; S6 contextual institutional norms. |
| Rationale | Ordinary structures remain consequential; relocation, repair and reuse preserve physical continuity without requiring universal detailed interiors. |
| Assumptions | No universal nomad shelter type, mining technique, aging rate or religious orientation; scenario capabilities and material/thermal evidence explicit. |
| Tradeoffs | Compact records still cost space; thermal/material qualification enlarges first survival slice but avoids unsupported exposure/comfort shortcuts. |
| Affected modules | structures/inventory/world/subsistence/people/social; BUILDINGS_AND_MATERIAL_LIFE owner; T05/T12A/T14/T15. |
| Validation | G20/G21 scoped substage controls, G18 observer parity, G10 qualified exposure and later G22 resource costs. |
| Rejection/revisit criteria | Revisit causal simplification if capacity/heat/material outcomes fail; changing importance cannot erase a structure or change physics. |
| Superseded decision | Narrows former S5-only persistent-site/fire deferral for minimal camps and contained hearths; landscape wildfire/complex construction remain later. |

## ADR-023 — General ideas, collective projects and fallible learning

| Field | Record |
|---|---|
| Decision | Ideas may adapt known actions, propose rules/strategies or invent; adoption and execution are separate. |
| Status | Selected R6 planning architecture; early and later subsets unimplemented and uncalibrated. |
| Context | The user rejects innovation-only ideas and asks for practical, political, architectural and strategic proposals that can fail. |
| Requirements | R59–R61/R67/R69/R70; inherited R06/R12–R14. |
| Options | Innovation-only recipe unlocks; free-form authoritative agents; bounded general proposals linked to real executors. |
| Evidence and source IDs | J01/J02, H05/H11/H12/H19, I03/I05/I07, M06; A-D21. |
| Selected option | Concern/aspiration→candidate→communication/response→social commitment→project/attempt→observed feedback. S2 known actions first; S4 richer composition. Knowledge/social/projects retain distinct ownership. |
| Rationale | A log barrier or sharing rule can be a consequential idea without inventing a new technology; failed coordination and mistaken learning remain possible. |
| Assumptions | Candidate generation, attention and updating need contextual qualification; bounded vocabulary is explicit, not unlimited human creativity. |
| Tradeoffs | More bookkeeping and tests; no automatic correct diagnosis, optimal plan or universal innovation rate. |
| Affected modules | knowledge/cognition/social/projects/institutions boundary; material/movement/people executors; new ideas and early-band owners. |
| Validation | G23 lifecycle, G13 innovation, G26 learning; T11A/T12/T12A/T14/T14A/T16; exact rollback/access and prospective timing. |
| Rejection/revisit criteria | Revisit policies when held-out evidence or distributional tests fail; preserve private/unsupported/failed cases and do not fix results with global bonuses. |
| Superseded decision | Extends ADR-007 beyond invention and narrows earlier S4-only interpretation of ideas; rich invention remains later. |

## ADR-024 — Generative forms and differentiated mathematical practice

| Field | Record |
|---|---|
| Decision | Architecture emerges from admitted spatial/component/operation compositions and actual construction, with independent scoped physical evaluation. |
| Status | Selected R6 planning decision; no construction solver, grammar or performance proof implemented. |
| Context | The user wants historically unfamiliar forms, evolving solutions, symbolic spatial choices, mathematics and engineering without a fixed style ladder. |
| Requirements | R62–R64/R66/R68; R54–R58 continuity. |
| Options | Historical style prefabs; unconstrained procedural decoration; finite executable component/design graphs plus construction-stage checks. |
| Evidence and source IDs | K01–K07/J01, existing B/W sources; A-D22/A-D24; RB-C05/06/09. |
| Selected option | Known S2 shelter/measurement practices; richer S4/S5 forms and stages. Separate exact engine quantities from actor estimates, procedure competence, notation and explanation. Style names are observational/learned, not physical selectors. |
| Rationale | Allows novel combinations and revivals without granting unsupported materials, knowledge or safety; philosophy can guide choice while work and physics determine fabric. |
| Assumptions | Finite geometry/joint/load grammar limits possibilities; source-specific structural and measurement qualification remains open. |
| Tradeoffs | Cannot support arbitrary new physics or certify all hazards; deeper detail can increase computation and reveal approximation error. |
| Affected modules | structures/world/inventory/project executors; knowledge/math practices; emergent architecture owner and R5 records. |
| Validation | G24 novel combinations, construction-stage counterexamples, estimate errors and unknown solver results; G21 material/lifecycle and G18 camera parity. |
| Rejection/revisit criteria | Reject unsupported-certification claims or omniscient solver guidance to agents; refine qualified mechanics before consequential use and profile bounded search. |
| Superseded decision | Extends ADR-022 design generation without replacing material/identity authority; no historical style enum introduced. |

## ADR-025 — Institutions and meaning from practices, without type switches

| Field | Record |
|---|---|
| Decision | Government is executable roles/rules/practices; meanings and traditions are carried by people and records, not causal government/style labels. |
| Status | Selected R6 plan; minimal S2 practices versus richer S3/S6 institutions and later formal traditions explicitly scoped. |
| Context | The user wants emergent management, philosophy and historical weight, with early bands already socially and materially capable. |
| Requirements | R63/R65–R70 and R60 harmful-proposal consequences. |
| Options | Named government/ideology bonus packages; decorative narrative alone; domain-specific practices, contested recognition and transmitted meaning. |
| Evidence and source IDs | I01–I07, M01–M07, H03/H13–H16, K07; A-D23–25. |
| Selected option | Institutions owns normative versions/roles/cases; social observable responses and voluntary commitments; knowledge private recognition/interpretations; projects task graphs. UI classifications are read-only; actor names act through learned meanings. |
| Rationale | Names do not supply authority, compliance or prosperity. Same institutions can be understood differently; early social thought need not await scholarly disciplines. |
| Assumptions | Context-specific norms/ritual/recognition and cultural carrier models need qualification. Formal philosophy/sociology are optional sustained practices, not universal stages. |
| Tradeoffs | Plurality, contested rules and uncertain motives cost more state than a single type; no neat compulsory civilization progression. |
| Affected modules | institutions/social/knowledge/projects; early meaningful practices; event/memory/public-story projections. |
| Validation | G25 rule/role/label parity and actual enforcement; G26 transmission/meaning/no automatic buffs; T14A early witnesses, later G10 context review. |
| Rejection/revisit criteria | Revisit if labels secretly drive behavior, enforcement is omniscient, ritual guarantees benefit or unsupported demographic coercion shortcuts appear. |
| Superseded decision | Extends ADR-010/016/022 and early S2 scope; preserves R4 event recording and optional observer prose without granting causal authority. |

## ADR-026 — Optional additions, shared fabric and situated maintenance

| Field | Record |
|---|---|
| Decision | Additions are optional constructed assemblies or explicit alteration phases, with shared physical references and local intervention effects. |
| Status | Selected R7 planning decision; tiny qualified shelter subset S2 and richer S4/S5c/S6 scope. |
| Context | The user requests annexes where they exist; existing contracts did not resolve cross-structure fabric, access, space competition or defect-driven maintenance. |
| Requirements | R54–R58, R62/R64, R71/R72; GD01–GD03. |
| Options | Automatic cosmetic annexes; a second building-balance subsystem; optional projects within current identity/material owners. |
| Evidence and source IDs | B10–B12 qualitative sources and their modern/site-specific limits; B01/B06 and R5/R6 conservation contracts; A-D26. |
| Selected option | Optional projects, explicit component/assembly classification, unique shared fabric, real space/time use and observable local repair. |
| Rationale | A building can remain unchanged or grow unevenly; additions must affect physical use without copying materials, identities or occupants. |
| Assumptions | Assembly classification and coarse space compatibility are engineering choices; mechanics, costs, detection and maintenance rates need contextual qualification. |
| Tradeoffs | More interfaces and invalidation work; rich interiors/shared masonry remain later. Rough appearance is neither guaranteed danger nor free durability. |
| Affected modules | Structures, inventory, projects, movement/reservation, knowledge; buildings and generative forms. |
| Validation | G20/G21/G24 early/later subsets: zero annex, ID continuity, retained fixed bay, shared wall, blocked access, space conflicts, hidden defect and local repair. |
| Rejection/revisit criteria | Revisit if component ownership duplicates balances, hidden refinement changes outcomes, annexes appear automatically, or mechanics exceed tested envelopes. |
| Superseded decision | Extends ADR-022/024; retains existing portable-assembly identity and prospective exposure. |

## ADR-027 — Situated commitments, understanding and continuing intentions

| Field | Record |
|---|---|
| Decision | Promises/rights/interpretations are distinct from physical admission; conditional terms and private continuing intentions survive until actual revision or resolution. |
| Status | Selected R7 plan; minimal S2 coordination and interpretation, richer S3/S4/S6 systems later. |
| Context | Care promises were ambiguously hard constraints; term revision, scoped permission, actual uptake and continuity between hourly choices were underspecified. |
| Requirements | R59–R61/R67–R70/R72; GD04–GD08. |
| Options | Perfect obedience and universal understanding; unconstrained random choice; finite evidence-mediated commitments and policy continuity. |
| Evidence and source IDs | Existing I01/I04, J01/M06/I05 used within registered limits; RB-H07/RB-C01–07 remain open; A-D27/28. These are design corrections, not new historical measurements. |
| Selected option | Domain-owned promises/grants, immutable expressed terms, prospective amendments, private interpretations, costly clarification and explicit reconsideration conditions. |
| Rationale | Failure and disagreement become executable consequences without creating omniscient organizers, invisible rights barriers or compulsory productivity. |
| Assumptions | Switching/attention weights, interpretation repertoire, review/deadline and social response policies are explicit uncalibrated assumptions. |
| Tradeoffs | More pending state and open/ambiguous cases; no universal psychological theory or guaranteed successful coordination. |
| Affected modules | Knowledge/cognition, social/institutions, projects, shared reservations, inventory, population refinement. |
| Validation | G06/G23/G25/G26: unperformed care, limited loan, changed terms, mutual waiting, late awareness, asymmetric uptake, costly clarification and continuity/interruption controls. |
| Rejection/revisit criteria | Reject duplicated private meaning, inherited personal consent, global property claims, automatic replacement labor or policy beliefs corrected by hidden truth. |
| Superseded decision | Clarifies ADR-023/025 and architecture policy; accepted obligation no longer means physical impossibility of breach. |

## ADR-028 — Evidence-backed following and bounded sandbox branches

| Field | Record |
|---|---|
| Decision | Deliver early close-follow episodes and typed sandbox interventions through isolated child runs with explicit provenance. |
| Status | Selected R7 product plan, not an implemented interface, branch command or validated experience. |
| Context | R4 registered talks, lived events and powers but left initial catalogue, perspective layout, attention budget and short-loop acceptance open. |
| Requirements | R45–R49/R70/R72; GD09/GD10. |
| Options | Defer all product behavior to S7; alter original state without trace; early evidence-linked views and limited qualified branches. |
| Evidence and source IDs | Existing single-run authority/epistemic/replay contracts; user sandbox choice. Layout/catalogue/branch machinery are product decisions; A-D29. |
| Selected option | S2 map+inspector+five-card episode strip, facts/accounts/perspectives, identity follow and three typed powers: provisions, future admitted forcing and supported structure condition. |
| Rationale | The first bands must be understandable to follow; players can introduce situations without dictating decisions or rewriting the original history. |
| Assumptions | Fresh child RunId with complete reference rebase, independent mutable stores and retained logical RNG lineage; finite archival dependency/quota; no-op normalized parity before changed scenarios. |
| Tradeoffs | Adds branch/reference checks and UI work; expressive prose and broad power catalogue remain later. Product witnesses do not prove universal fun. |
| Affected modules | Runner/persistence/RNG protocol, domain executors, diagnostics/history and native UI; PLAYER_OBSERVATION_AND_INTERVENTION owner. |
| Validation | G27 V0/V2/V10 native witnesses; G01/G02 isolation/continuation including future allocations, G11/G16 observation parity; existing G09/G10 unchanged. |
| Rejection/revisit criteria | Reject powers without domain receipts, mutated parent state, run-ID-driven reseeding, partial reference rebase, invented dialogue/motives or unmarked external sources/sinks. |
| Superseded decision | Extends ADR-008/010/011/016 and R4 registration; refines run/entity RNG namespace for explicit branching while independent root runs retain isolated streams. |
