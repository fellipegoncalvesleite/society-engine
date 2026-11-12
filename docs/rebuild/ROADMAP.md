# Dependency roadmap

Status: **proposed Rust hybrid-population REBUILD roadmap, revision 7; no stage implementation has begun in this assignment**. This is the future engine's implementation order, not a universal sequence of human history. Current accepted legacy behavior, protected candidates and pending reviews remain described in [repository audit](REPOSITORY_AUDIT.md).

[Strategy](STRATEGY_AND_LANGUAGE.md) selects the replacement boundary and one language. [Architecture](ARCHITECTURE_AND_MODEL.md) owns model contracts; [validation](VALIDATION.md) owns scenario/gate definitions, denominators, sample sets and thresholds. This roadmap refers to those authorities instead of duplicating their parameters. [Initial implementation plan](INITIAL_IMPLEMENTATION_PLAN.md) gives executable S0–S2 tasks and proposed paths; those paths and commands are not claims about existing code.

## Coverage and stage interpretation

The complete ten-column disposition matrix is [Inputs and reconciliation §5](INPUTS_AND_RECONCILIATION.md#5-complete-old-roadmap-crosswalk): all 47 old entries, including Items 5.5/10.5 and WORLD-M0, have destinations or explicit rejection. Its §§6–8 preserve SCALE-1, M0.1–M0.8, named implementation tasks, 29 additional ambitions and 18 DIAG lessons. Its R01–R41 IDs identify original and revised requirements, including band-first delivery and adaptive detail. No old item is silently removed by this shorter stage order.

Retained concepts include physical-unit semantics, conserved people/material, limited knowledge, actual execution before effects, bounded state, truthful failure and evidence-backed explanations. Retained evidence is reference material, not acceptance evidence for the rebuilt engine. Old aggregate owners, unfinished terrain code and old-save histories are not imported automatically.

Each stage has three independent readiness judgments: **research** (context-specific mechanisms/parameters qualified), **design** (contracts sufficiently specified for its scope), and **implementation** (code and evidence actually exist). Today all implementation readiness is **not implemented**. A passed mechanism test permits only its declared claim; it does not establish scientific validation. A missing parameter pack is a named research gap, not permission to invent values.

A stage's exit is an evidence package plus scoped review acceptance. No stage starts automatically from this document: future implementation must be separately authorized. Once a stage is authorized, local decisions inside its contracts do not need repeated permission. A failed foundational gate stops dependent feature additions; independent literature extraction, design review and diagnostic work may continue.

## Dependency graph and critical path

```mermaid
flowchart TD
  A[Separate implementation authorization] --> S0[S0 Contracts and Rust native feasibility]
  E[Ecological parameter qualification] --> S1[S1 Independent world and ecology]
  S0 --> S1
  H[Human life table and care parameter qualification] --> S2[S2 Living bands and detailed comparator]
  S1 --> S2
  S2 --> SH[S2H Band-scale approximation and history qualification]
  SH --> S3[S3 Social relationships and group change]
  S3 --> S4[S4 Personal innovation and cultural transmission]
  S4 --> I[Small-scale society integration gate]
  I --> S5[S5 Regional lives and material landscapes]
  S5 --> S6[S6 Cultivation and larger social organization]
  S6 --> S7[S7 Long-duration and whole-system closure]
  S0 --> D[Diagnostics persistence and UI increment every stage]
  D -. repeated integration gates .-> S2
  D -. repeated integration gates .-> S7
  R[Later context-specific research] -. qualifies chosen mechanisms .-> S3
  R -. qualifies chosen mechanisms .-> S4
  R -. qualifies chosen mechanisms .-> S5
  R -. qualifies chosen mechanisms .-> S6
```

The first critical path is S0 identity/time/accounting/rollback → S1 independent environmental fluxes → S2 coupled people, acquisition, sharing, care, timed reproduction and movement → G09 demographic capability and G10 pattern validation. Choosing a language, generating an attractive world or keeping one band alive does not complete this path. S0 establishes one mixed-capable model; S2 delivers the band loop and its detailed comparator. S2H qualifies approximation and history on band-sized scenarios before downstream reliance. Small bands may retain every member in detail. W2/G17 is a distant S7 stress study after S5/S6 prerequisites and is not required for S0–S4 acceptance.

The later critical path adds social choice and membership, person-carried practices, integrated small-scale society, material places and regional flows, then institutions and their failure modes. Development order is not in-world causality: settlement does not require farming, metalworking does not require centralized government, and mobile societies may remain mobile indefinitely.

| Work that can proceed independently | Stable prerequisite | Integration boundary |
|---|---|---|
| Ecological source/parameter qualification and human life-table/care qualification | Shared units, context and access/provenance template | S1/G04 and S2/G08–G10 cannot pass before their own packs are qualified |
| Pure unit/ID/RNG oracles and persistence corruption fixtures | Agreed S0 contracts | Same runner state model including disjoint detailed/background ownership; one integration owner resolves contract conflicts |
| UI wireframes/read-model layouts and scenario manifests | Typed query/command contract | Real native host/headless parity and causal-event drill-down required at S2 |
| Terrain/water and plant/fauna implementation slices | S0 accepted; shared world/flux interfaces | They must integrate under S1 accounting before human consumers attach |
| Scenario ensembles | One immutable executable/configuration and registered seed set | Separate processes/worlds; canonical comparison, never shared mutable RNG |
| Later literature and mechanism alternatives | Named future question and owner | Research does not authorize early production state or schemas |

Do not parallelize edits to the same authority without explicit file ownership and an integration owner. Parallel investigation is useful; two writers for person state, resource lots or epistemic memory are not. After any integration, rerun the directly affected contracts and whole-slice gates before proceeding.

## S0 — Executable contracts and toolchain feasibility

| Field | Required content |
|---|---|
| Purpose | Establish a small, auditable Rust runner and product boundary that can support the required identities and physical accounting before biology grows around it. |
| Prerequisites | Separate implementation authorization; chosen isolated checkout and exact base; preservation snapshot; current `PROJECT_STATE.md`; ADR strategy/language accepted for this stage. |
| Source requirements | R01–R04, R19–R27, R29–R35; OLD-07/43; X-SCALE1/X-M01; D03/D05/D06/D14. R50/R51/R55; ADR-020–022. |
| Research readiness | Language capabilities inspected; comparative workload performance unknown. PRNG algorithm/version and numeric reference vectors still require explicit selection; no anthropological parameter is needed for exact contract fixtures. |
| Design readiness | Hourly schedule, 365-day convention, units, single authority, transactional rollback, replay scope and snapshot boundaries specified in architecture. Concrete discriminated unions/host API and bounded allocation choices are deliverables. R6 adds typed idea/project/practice identities and separate content access, commitment and task-state owners; no rich institution ontology is required in the first schema. |
| Implementation readiness | Not implemented; proposed `next/` has no claimed runner or commands. S0 creates the independently testable foundation and records measured feasibility. |
| Delivered behavior | Create/step/pause/query/snapshot/restore a synthetic contract world; stable person/event/lot identities; atomic failed-hour rollback; isolated runs; identical headless/native-host causal stepping. |
| Implementation scope | Rust-only Cargo toolchain/tests, strict boundary schemas, IDs/units/clock/RNG, runner scheduling/transactions, minimal stores, persistence/checksums, command idempotence, read-only views and bounded trace transport. Metric frame/WorldPack identity and minimal structure-ID/schema boundaries (no speculative city mechanisms). |
| Exclusions | New ecological biology, fertility/care mechanisms, social institutions, old aggregate-save migration, protected legacy edits, runtime LLMs, multicore shared-state simulation and framework generalization. |
| Contracts | One mutable owner per field; no raw world in cognition; no wall-clock/random global behavior; exact integer identity/time; declared float tolerances; no partial-hour commit; selecting UI entities consumes no simulation randomness. |
| Tests/experiments | V0 unit/clock/ID examples, PRNG vectors, G00–G02 applicable contract fixtures, deliberate phase faults, interleaved worlds and corruption; host/query observer controls; a W1-shaped allocation/step proxy and tiny W0 mixed-owner transfer fixtures; no city-scale allocation or benchmark. G18 unit/frame primitives; extend persistence/rollback fixtures to structure references. G23 record/rollback/access primitives, with G25 label-isolation contracts before social mechanisms are implemented. |
| Acceptance evidence | Exact build/runtime/configuration, executable command outputs, digest parity, rejection/fault witnesses, allocation/proxy measurements and limitations. Do not claim full biological G00/G02/G11/G12 closure from placeholder stores: those gates repeat with real S2 mechanisms. |
| Failure response | Locate first mismatch/unsupported runtime/copy bottleneck. Repair contract or profile bounded alternatives; if workload feasibility threatens one-language/native-workbench constraints, revisit language/scale ADR before S1 expansion. |
| Documentation updates | Populate current module/API map, runtime versions, commands, selected RNG/numeric decisions, evidence paths, scope of determinism and updated root state. Mark proxy performance separately from production throughput. |
| Next-stage unlock | Accepted S0-owned contract checks and feasible native/headless skeleton unlock S1 implementation; independent ecological/human source qualification can already run. |

## S1 — Independent physical world and ecology

| Field | Required content |
|---|---|
| Purpose | Demonstrate a seasonally changing physical ecosystem with no human-dependent replenishment before humans rely on its resource output. |
| Prerequisites | S0 accepted; scenario/forcing identities and ecological parameter manifest prepared; one chosen predation response and declared boundary/spin-up policy. |
| Source requirements | R15–R17, R19–R26, R29–R30, R34/R36; OLD-WORLD-M0/11/12; X-M02–X-M06; A05/A07/A08; D03/D05/D10/D12/D15. R52/R54 minimal environmental prerequisites. |
| Research readiness | Coupled water/vegetation and cohort ecology supported as abstractions; source-qualified productivity, mortality, feeding/reproduction and numerical response ranges remain required. A reference ecosystem is narrower than a universal biome model. |
| Design readiness | Terrain/drainage, daily prescribed weather, soil/surface water, plant functional groups and fauna cohorts have declared owners and fluxes. Detailed curves and scenario calibration become explicit before empirical gates, not improvised against successful runs. |
| Implementation readiness | Not implemented. Begin with two plant groups, one herbivore and one predator using the selected seasonal terrestrial scenario. |
| Delivered behavior | Rain/water stores constrain plant growth; competing plants reproduce/disperse; herbivores feed and reproduce; predators consume prey; depletion, local loss, recovery and boundary exports can occur without people. |
| Implementation scope | Physical map/patch identities, drainage terminals and basin storage geometry, forcing table, water ledger, biomass/seed/detrital stores, cohort birth/death/dispersal, resource queries, initialized-state identity and inspection. Only a small synthetic seeded terrain builder here; realistic regional generation/imports remain S5. Include declared wind/wetness/temperature and finite gatherable shelter/fuel resources needed by S2 within a source-qualified local forcing pack. |
| Exclusions | Full atmosphere/fluid/tectonic simulation; detailed mineral deposits; fish, natural fire and disease until S5 qualification; human resource bonuses; old M0.2 task continuation or implied provider cutover. |
| Contracts | In-situ ecology has one owner; habitat potential is not edible stock; predation debits prey once; local recolonization needs propagules/migrants; no global fauna cap by tile order; capacity failure pauses rather than alters ecology. |
| Tests/experiments | G03 accounting, G04 zero-human seasonal/drought/predator-removal scenarios, G05 timestep/grid/ID-order/area sensitivity with the same integrated forcing across timestep comparisons, S0 persistence/isolation regressions and W1-shaped memory/runtime measurements. Connected drainage and basin boundary checks; source/forcing identities and fuel biomass accounting. |
| Acceptance evidence | Every flux closes within declared tolerance; full V1 seed/time-series outputs retained; numerical stability distinguished from ecological collapse; qualified reference-pattern intervals registered before evaluation. Passing persistence alone is only mechanism readiness. |
| Failure response | Stop human coupling if balance, geometry or numerical gates fail. Classify physical-source absence, wrong flux, discretization, parameter gap or genuine adverse regime before tuning; preserve failed maps and seeds. |
| Documentation updates | World recipe/forcing/parameter provenance, ecological ODD submodels, missing-process limits, scenario qualification, sensitivity plots/tables and state/evidence index. |
| Next-stage unlock | Accepted S1 accounting, autonomous dynamics and declared ecological-pattern gates unlock S2 production coupling. S2 research/data-contract preparation can proceed during qualification, but incomplete S1 evidence cannot be relabeled accepted ecology. |

## S2 — Coupled individual survival and demographic continuity

| Field | Required content |
|---|---|
| Purpose | Deliver the first meaningful individual simulation: suitable populations can reproduce and support dependents across generations using finite resources, real care and physical movement. |
| Prerequisites | S0/S1 accepted; qualified age-specific biological tables, initial age/relationship/care distributions, food-energy conversions and hazard decomposition; registered V2/V3 regimes and empirical comparison patterns. Qualified bounded shelter/exposure/fuel properties and time costs; no mortality double counting. Contextual initial cultural repertoire and declared practical measurement/learning/ritual evidence; RB-C01–04/06 scope reviewed with G10. |
| Source requirements | R04–R10, R12–R13 minimal learning, R15–R17, R20–R27, R29–R30, R34/R36; OLD-01/02/06/08/09/10/10.5/13/14/17/18/19/21/23/26/39/41/43; D01–D13/D16/D18. R50/R55/R58; ADR-020/022. R59–R61/R64/R67–R70, ADR-023/025 and scoped ADR-024. |
| Research readiness | Individual life courses and care/intergenerational transfers have support; exact initial distributions, condition-dependent reproduction, competing hazards, acquisition rates and policy weights need contextual qualification. Universal lifespan/growth constants are excluded. |
| Design readiness | Stable people, bodily reserves, age/pregnancy/lactation, time budgets, inventory, perception, personal memory, care/partnership/residence and minimal group identity are specified as one coupled slice. |
| Implementation readiness | Not implemented. Integration must build these prerequisites together; the detailed reference cannot be replaced by UI-only people. The shared model already permits background units, but their use depends on qualified causal sufficiency, not a population threshold or mandatory ratio; an inert count cannot satisfy the behavior contract. |
| Delivered behavior | Named people observe/remember local opportunities, learn simple action values from outcomes, drink/acquire/share/eat/rest/care/travel; conceive, bear children, develop/age and die; remain alone or affiliated; coordinate minimal residential journeys while preserving identities and kin/care ties. Choose and maintain camps; gather/carry/erect/repair/dismantle simple shelters; use finite-fuel contained hearths and real water collection; inspect the same world across four zoom bookmarks. T11A known-action ideas and collective proposals, dissent/commitments and failed attempts; T14A costly teaching, stories and selected meaningful practices with differing interpretations. |
| Implementation scope | Actual resource extraction/cargo/intake, individual exposure, finite work/care, partnerships and parent/caregiver references, timed reproduction, birth/death events, residence/affiliation IDs, local observation/testimony, limited route memory and basic person/band inspection. T12A adds compact structure/kit/placement records, occupancy and qualified thermal/exposure effects. These minimal persistent camps and contained hearths are explicitly brought forward from the former S5-only place/fire scope. Minimal projects/practice records, practical quantities/measurement uncertainty and actual transmission; no empty culture until a later philosophy stage. |
| Exclusions | Rich invention and comprehensive cultural/institutional models beyond the selected early practices, detailed household institutions, formal reputation/leadership, elaborate fission politics, organized warfare, complex disease, property/markets, old-save person-history reconstruction and guaranteed survival. Full geology/mining, wells, regional map generation/imports, full interiors and landscape wildfire remain later. |
| Contracts | Every person-hour has at most one reserved activity; care is performed, not inferred from proximity; learning consumes actual observations/outcomes; reference group counts derive from living members; mixed counts additionally include only the exclusive background portion; affiliation does not teleport; journeys carry actual people/food/water; infant nutrition has an explicit donor/food delivery with physical cost distinct from care; no invisible caregiver/resource rescue. |
| Tests/experiments | G06 work/intake/care (no new acquisition without actual work, while consuming legitimately held inventory remains valid), G07 solitary/group travel and identity continuity, G08 reproductive/mortality implementation, G09 multi-generation capability and G10 independent pattern validation; repeat G00–G05 applicable interfaces plus G11 observer/UI and G12 real workload/bounds. G18 camera/metric parity and G20/G21 early shelter/material subset; carry/assembly/time/fuel negatives and abandoned-camp return. G23/G24/G25/G26 early subsets, prospective response/execution and no automatic ritual/cooperation benefit. |
| Acceptance evidence | All V2 witnesses and negatives; all registered V3 seed outcomes including failures/capacity stops; real births/deaths and generation ancestry; care/person-time/intake denominators; source-pattern discrepancy table; W1 measured performance and save/load continuation. G09 alone remains provisional, not scientific validation. `CapacityReached` is censored/incomplete, neither success nor extinction; the suitable-regime gate remains incomplete until the whole fixed seed set is rerun under a larger engineering budget with unchanged biology or scope is explicitly revised. G10 remains blocked until parameter/evidence qualification and registered pattern thresholds are complete. T12A ledgers, exposure qualification, identity/save/rollback and independent source-pattern limits; no shelter-granted survival. Trace concern→proposal→particular responses→real work→accessible feedback; explicit early gate subsets, initial-repertoire provenance and missing empirical limits. |
| Failure response | Stop S3 feature addition. Recover first budget/lifecycle/knowledge/parameter mismatch; compare specific mechanisms and appropriate uncertainty. Do not add culture, boost fertility/yield broadly, suppress deaths or redefine suitable seeds after results. |
| Documentation updates | Individual/subsistence/social-minimum contracts, qualified assumptions, initial-condition provenance, complete stage gate ledger, known validation limits, user walkthrough and exact next stage boundary. |
| Next-stage unlock | The declared S2 evidence and review close the first meaningful validated slice within its narrow context. S2H qualifies background approximation next; S3 opens only after applicable S2/S2H gates, including the prespecified G10 empirical scope, are accepted; unresolved evidence is named, not waived implicitly. |

## S2H — Consequential background population and selective history

| Field | Required content |
|---|---|
| Purpose | Qualify adaptive detail and selective history on functioning bands within the already mixed-capable engine, without forcing any fraction of a small band into coarse state. |
| Prerequisites | S2 reference contracts and declared empirical scope accepted; mixed ownership primitives from S0; qualified aggregation protocol. No W2/G17 city proxy is required or scheduled in this stage. |
| Source requirements | R37–R41 update R04/R19/R26/R27/R29; all earlier physical/care/knowledge requirements retain their causal meaning at declared resolution. |
| Research readiness | This is an engineering/modeling abstraction, not established empirical equivalence. Joint-state sufficiency, tail effects and rare-event bias require explicit comparison and qualification. |
| Design readiness | POPULATION_AND_HISTORY defines three independent axes, disjoint counts, anchor continuity, promotion/demotion, background action and observation-neutral history. |
| Implementation readiness | Not implemented; Rust crates/fixtures and commands are future tasks. |
| Delivered behavior | Background units actually work/consume/care/reproduce/move/learn; ordinary activity may trigger a detailed person before a consequential individual outcome; sites and collective history persist without invented biographies. |
| Implementation scope | Heterogeneous local units, shared physical ledger, conditional present-state reconstruction, protected anchors, actor opportunity selection, history filters, matched band-sized comparisons and local dependency/error-driven resolution policy. |
| Exclusions | Full historical city economy/institutions, exact unknown genealogy, automatic protagonist privilege, camera-driven causal detail, universal error bounds, claimed performance without measurement. |
| Contracts | N=background-exclusive counts+alive detailed; anchors counted once; no-time switch conserves bodies/material/time and protected facts; shared assets not cloned; background never gets free labor/care/knowledge. |
| Tests/experiments | G14 mixed transactions/rollback and incomplete exposure; G15 detailed-versus-coarse patterns/tails; G16 observer/history neutrality and ordinary emergence, including all-detailed versus mixed small-band cases; G17 is explicitly deferred. G18/G20/G21 early-scope checks also cover mixed occupancy/care/work budgets and background actors, without camera-selected detail. R6 ideas, active commitments, unique carriers, dissent and meaning survive admitted detail changes; ordinary background opportunities remain eligible. |
| Acceptance evidence | Discrepancy protocol and all runs, first-failure receipts, caregiver/carrier counterexamples, inference/unknown-history labels, measured small-band costs and explicit approximation limits; no city-capacity claim. |
| Failure response | Refine affected local state or reject approximation; keep reference evidence. Do not compensate with yield/fertility bonuses or suppress ordinary candidates to meet detail budgets. |
| Documentation updates | Population contracts, ADR-014–018, approximation assumptions/backlog, gate manifests, measured N/D/B/edges/transitions, archive semantics and PROJECT_STATE. |
| Next-stage unlock | Accepted scoped mixed behavior unlocks S3/S4 reliance on background actors; S5/S6 must still implement regional/urban material and social mechanisms before S7 large-city stress work; it cannot block band milestones. |

## S3 — Relationships, encounters and voluntary group change

| Field | Required content |
|---|---|
| Purpose | Make social composition and collective actions consequences of individual relationships, proposals, conflict and physical encounters. |
| Prerequisites | S2 and S2H exits accepted; bounded social-edge/query design and context-specific cooperation, mobility, influence and interpersonal-conflict assumptions qualified. |
| Source requirements | R06/R09–R11/R18/R22/R29–R30; OLD-03/04/06/13/14/18/19/23/24/27; A03/A12/A21; D02/D04/D16. |
| Research readiness | Residential flexibility/non-kin cooperation vary across contexts; a universal group-size, marriage, consensus or war rule is unsupported. Proposal/admission and violence-frequency models need explicit alternatives and observational limits. |
| Design readiness | Person ties and affiliation/residence separation established in S2; this stage specifies friendship/rivalry/trust/reputation, temporary influence, negotiated task plans and bounded group-change lifecycles. |
| Implementation readiness | Not implemented; no relationship label or group score counts without events and behavioral readers. |
| Delivered behavior | People encounter others, cooperate/refuse, communicate proposals, leave/join/visit, form new affiliations, split/reunite, influence one another, mediate disputes, flee or engage in scoped interpersonal violence with bodily consequences. Proposals may change sharing, coordination or dispute practices; expressed support, actual contribution and personal recognition can differ. |
| Implementation scope | Local social perception and contact, directed evidence-bearing ties, reputation through actual communication, task participants, temporary leadership, individual dissent, identity-preserving fission/fusion, return/failure and conflict aftermath. Extend minimal S2 practice records into negotiated rules and domain-specific temporary roles, with real response/monitoring costs; G25 scoped rule-in-use evidence. |
| Exclusions | Universal residence/marriage norms, permanent offices, state borders, tax, organized war institutions, captivity economies and source-free social knowledge. A fixed government-type progression or label-created authority. |
| Contracts | Presence≠encounter≠recognition≠trust≠permission; no global graph access; proposal does not control another person; memberships never duplicate bodies; dependents' movement requires feasible care/companions; no timer-only successful daughter group. |
| Tests/experiments | Extend V4 and G13 social witnesses: unequal knowledge, refusal/no-decision, temporary separation, declined entry, stable/failed fission, reunion, broken trust/repair, aggression avoidance and lethal outcome; regress S2 viability and all transfer/accounting gates. |
| Acceptance evidence | Event-linked participant decisions, actual positions/cargo/health before and after group changes, encounter denominators, bounded graph/profile results and context-specific held-out patterns; rare branches identified as controlled only when not naturally observed. |
| Failure response | Repair exact authority or missing social mechanism; never convert friction automatically to hostility or tune all ties to ensure society persists. A broken care/survival foundation reopens S2 rather than receiving a social workaround. |
| Documentation updates | Social actor/edge/transition contracts, source assumptions/alternative mechanisms, fission migration rationale from old evidence, failure outcomes and review ledger. |
| Next-stage unlock | Accepted social/contact/membership mechanisms unlock rich transmission and innovation S4; basic personal learning remains part of already accepted S2. |

## S4 — Personal innovation, transmission and cultural practices

| Field | Required content |
|---|---|
| Purpose | Generate practical variation through identifiable people, actual attempts and social learning; allow knowledge to spread, fail, change and disappear. |
| Prerequisites | S2 personal epistemic store and costly actions; S3 real contacts/relationships; explicit finite material-operation grammar and a small set of physically executable practices; qualified learning alternatives. |
| Source requirements | R06/R12–R14/R18/R29–R30/R36; OLD-05/16/21/22/25/28/37; A01/A09–A11/A15/A16/A25. R59–R64/R66/R69/R70. |
| Research readiness | Social learning and cumulative culture mechanisms have bounded support; opportunity/fidelity/skill-loss parameters and network effects are context-dependent. Teaching is not assumed universally optimal and population size does not guarantee complexity. |
| Design readiness | Information/skill/practice/belief/invention/adoption/effectiveness are distinct. Select delivered grammar, executors, learning/update rules and causal adoption mechanisms before code; later comprehensive language/religion detail remains provisional; early meaningful practices already belong to S2. |
| Implementation readiness | Not implemented; the old band practical-adaptation authority is retained as a conceptual/evidence reference, not imported as a second writer. |
| Delivered behavior | A person observes a problem, varies/recombines known operations, spends materials/time, obtains failure/partial/low-benefit/success feedback, revises practice; others observe/copy/learn imperfectly; carrier death/disuse/forgetting can lose practices and rediscovery can differ. General proposals adapt known solutions or compose new ones; explanations, practice competence, technical effects and social adoption may diverge. |
| Implementation scope | Person-owned recipes/skill, attempt provenance, small material executors, demonstration/attention/time, transmission across affiliations, bounded local categories/names, shared practices and limited contested norms/social memories. Extend the small S2 shelter vocabulary through finite executable material practices; knowledge or style alone creates no finished structure. Bounded material/spatial grammars, candidate variation, practical measurement procedures, meanings and cultural lineages; extend early ritual/teaching rather than introducing all culture here. |
| Exclusions | Unlimited open-ended invention, global research points/date unlocks, runtime authoritative LLM calls, comprehensive language grammar, formal religion/institutions and designs that grant effects without execution. |
| Contracts | The knowledge reducer alone writes epistemic state; a copied design is not mastery or ownership; an unexecutable hypothesis stays a plan; feedback blame requires specific evidence; cultural prestige cannot manufacture technical efficacy. |
| Tests/experiments | G13 innovation/transmission plus production attempt chains, absent-material/executor controls, isolated-contact controls, local mislearning, failed copying, successful teaching, loss/rediscovery, bounded memory and observer parity; compare alternative learning rules/networks. G23 richer idea/project cycles, G24 bounded mixed forms and G26 carrier loss/revival/false attribution; hold unsupported consequences before execution. |
| Acceptance evidence | Originating actor and every admitted transmission path; physical input/work/output provenance; failures and dead ends; known-subset/coverage labels; held-out practice/network patterns within declared context and no guaranteed positive network effect. |
| Failure response | Identify whether missing execution, information leakage, feedback overreach or unsupported learning rule caused mismatch. Do not add named technologies or permanent domain bans to hide the problem. |
| Documentation updates | Finite vocabulary/capability limits, innovation lineage schema, learning/cultural assumptions and empirical limits, grammar/executor coverage and memory-loss policy. |
| Next-stage unlock | A small-scale society integration review traces complete lives through care, tasks, relationships, learning, conflict, membership and memory. Its acceptance unlocks S5 persistent settlements/regional depth; it does not replace S7 whole-system audit. |

## S5 — Regional lives, material landscapes and ecological depth

| Field | Required content |
|---|---|
| Purpose | Extend the connected small-scale society into regional journeys, actual material production/exchange, persistent places and richer environmental responses. |
| Prerequisites | S4 integration accepted; each selected extension has a qualified context, scope and named owner. Physical goods/logistics precede exchange; durable material sites precede settlement morphology. |
| Source requirements | R15–R18/R20/R25–R30/R36; OLD-11–16/19/20/22/26/27/29/30/32/34/39; A01/A02/A05/A09/A12/A17/A18/A22/A23. R51–R58 regional/structure scope. |
| Research readiness | Detailed geology, transport/navigation, disease/fire, exchange and settlement processes are still research backlog. Select bounded scenario modules; no claim that one set of parameters represents all regions or economies. |
| Design readiness | Existing core authority contracts constrain extensions; finer material stock, regional portal, health and extended production contracts must be designed only for the selected next vertical substage. |
| Implementation readiness | Not implemented; S5 is deliberately divided into substage releases rather than one all-at-once feature pack. |
| Delivered behavior | Actual journeys spread people/knowledge/goods; production creates maintained/wearing objects; repeated use leaves observable places/trails/structures; communities form/shrink/relocate; exchange and skill-based specialization emerge when support permits. Material production and construction reflect practiced quantitative/engineering knowledge and plural social meanings, allowing unfamiliar combinations of supported forms. |
| Implementation scope | Extend S2 inventory/camp records into richer craft/logistics and persistent sites; then regional contact/exchange and settlement use; separately qualify added ecological regimes, aquatic sources, fire/disease, animal management and optional hereditary variation. Ordered slices: S5a qualified regional WorldPack generation/import and wider-domain ecology; S5b geology-conditioned accessible deposits, extraction/processing/haul and wells; S5c richer structures, paths, settlement morphology, repair and demand-led reuse. Minimal camp records already exist in S2; broader wildfire remains separate. G24 staged structural evaluation, temporary works and distinct measurement/craft transmission; revivals depend on accessible examples and resources. |
| Exclusions | Automatic farming/urbanism, institution-created surplus, formal states/markets/currency, old history fabrication and large-scale dynamics before resource budgets are measured. Genetics remains optional research-gated, not required for credible ordinary care/kinship. |
| Contracts | Site≠community≠polity; seeing/knowing≠owning; material objects and practitioners can travel separately; portals preserve identity/time/cargo; records of abandonment and ruins persist within retention policy; environmental additions share one physical truth. |
| Tests/experiments | Prespecify V4/V5 extensions for each substage: craft failure/wear, loaded travel/crossing, transfer refusal/loss, repeated/abandoned site, seasonal dispersal, ecological disturbance and disease exposure where added; repeat G03–G12 affected foundations. G19 generation/import controls, G21 extended lifecycle/material/well/reuse controls and a preregistered G22 regional trial; no country-size minimum. |
| Acceptance evidence | Material/labor fluxes and participant histories for every new behavior; scenario-pattern comparisons, numerical/resolution sensitivity, capacity/performance evidence and unchanged core conservation. No unspecified “all S5 tests passed” rollup. Source/hash/epoch/CRS/license manifests, causal boundary ledgers, construction/extraction histories and measured admitted extent. |
| Failure response | Stop only dependent additions and preserve failing scenario. Fix the owning physical/social contract; do not create a duplicate provider, hidden storage, infinite raw material, or whole-map cap to regain speed. |
| Documentation updates | Substage dependency/contracts, parameter qualification, source/migration provenance, site and transport schemas, explicit omitted biomes/hazards and updated roadmap status. |
| Next-stage unlock | Qualified production/places/flows and their integrated social/ecological evidence unlock only the S6 mechanism families whose prerequisites exist; other S5 research may remain deferred with no false completion claim. |

## S6 — Cultivation, durable economies, institutions and polities

| Field | Required content |
|---|---|
| Purpose | Permit higher social/material complexity through real prerequisites while allowing decentralized, mobile or nonagricultural histories to persist. |
| Prerequisites | Relevant S5 production/logistics/place/exchange foundations and complete actor histories; context-specific archaeological/anthropological research; separate design decisions for each selected mechanism family. |
| Source requirements | R10–R11/R14/R18/R25–R26/R29–R30/R36; OLD-20/25–27/30–38; A01/A04/A10–A16/A20–A23. R60/R63–R66/R68–R70. |
| Research readiness | Agriculture/domestication, political authority, inequality, organized violence, writing and resilience are heterogeneous and contested. This package retains their questions/prerequisites rather than inventing universal equations. |
| Design readiness | Ontology and forbidden shortcuts fixed; detailed submodels remain provisional. Each substage must pass its own research/design review before implementation authorization within S6. |
| Implementation readiness | Not implemented. No class, government, technology or civilization enum is a substitute for the missing mechanisms. |
| Delivered behavior | Where causes support it: repeated tending/breeding alters resources; obligations/stores support specialization; rules/roles acquire contested authority; writing/accounting affects particular decisions; organizations coordinate work or conflict; polities form, overlap, fail or transform. |
| Implementation scope | Dependency-ordered optional vertical families: cultivation/pastoralism; durable economy/access/property; roles/inequality/enforcement; organized aggression/captivity/peace; media/literacy/accounting; public works/urban provision/political reach; resilience/cascades. Contextual building norms (including orientation), rights, institutional patrons and contested religious/secular reuse build on existing structures. No mandatory west-facing Gothic template. Versioned participation/roles/decision procedures/rights/monitoring/sanction/review/succession/jurisdiction, with no authoritative governmentType enum. Formal philosophical, mathematical and social-inquiry traditions are optional supported practices, not date unlocks. |
| Exclusions | Mandatory camp→city/state ladder, date unlocks, guaranteed bronze/agriculture, population-generated rulers, prosperity scores, universal war/collapse meters and script-driven named civilizations. |
| Contracts | Benefits/burdens/participants/resource control and resistance are explicit; office≠competence; tax/tribute transfer real goods; coercion affects actual persons; archives require media/literacy/access; language/culture/religion/identity/polity remain distinct. |
| Tests/experiments | Prespecify counterexamples per family: failed crop/breeding, loss of skill, imported object without production knowledge, evaded obligation, weak/multiple leaders, peaceful alternatives, captivity escape/incorporation, record error and partial institutional collapse; rerun relevant prior gates. G21 same structure across contested use changes, costly conversion and alternative cultural orientations. G25 label parity versus practice sensitivity; false accusation, vacancy, contested jurisdiction, person-centered coercion and nonviolent alternatives. G26 competing meanings and formal claims using available records. |
| Acceptance evidence | Connected actors, physical flows and historical causes; empirical-pattern limitations and competing explanations; varied outcomes rather than one preferred civilization trajectory; measured boundedness before moving to larger entities. |
| Failure response | Return to failed prerequisite or disputed submodel; do not compensate through forced authority, free stores, compulsory raids or unexplained births. Unqualified families stay deferred without blocking unrelated supported experiments. |
| Documentation updates | Substage ADRs, research/assumption registers, rights/authority/record schemas, scope of historical claims, unresolved alternatives and all source-linked disposition updates. |
| Next-stage unlock | Only completed, explicitly scoped S6 families enter final S7 release certification; absent ambitions remain listed as deferred. No partial mechanism may be presented as implemented solely to fill a roadmap row. |

## S7 — Long-duration, scale, deep history and whole-system closure

| Field | Required content |
|---|---|
| Purpose | Validate the delivered system across long histories and resource limits, provide coherent historical exploration, and independently audit every final authority and connection. |
| Prerequisites | Accepted evidence for the release's declared S0–S6 scope; stable schemas/retention policy; stated supported hardware/runtime/scale; immutable release-candidate executable and registered scenarios. |
| Source requirements | R18/R19/R24–R35/R36; OLD-38–44; A06/A15/A19/A20/A24–A28; D13/D14/D18. |
| Research readiness | Long-run patterns and aggregation claims need explicit empirical context; historical periodization is interpretive. Large simulated time alone supplies no independent realism evidence. |
| Design readiness | Objective events/social memory/Chronicle separated; archive quotas and replay limits explicit. Detailed era detection, descriptive milestones and follow/navigation design are finalized only for actual delivered entities. |
| Implementation readiness | Not implemented. Basic UI/persistence/diagnostics already belong to S0–S2; this stage deepens and certifies them rather than introducing them late. |
| Delivered behavior | Follow persons/groups/sites through transformations; inspect causal histories and divergent memories; browse significant evidence-backed episodes; save/replay within declared retention; stop honestly at capacity, quota or unsupported state. |
| Implementation scope | Long-run W1/W2/W3 evidence, profile-driven scaling, archive/restore/replay, accessible product polish, deep history/wiki, optional descriptive era/milestone projections, full missing/disconnected-thread audit and release handoff. |
| Exclusions | Infinite history in finite storage, arbitrary replay beyond retained artifacts, universal civilization ranks, retrospective prose as causal evidence, platform/determinism promises not demonstrated, automatic deployment/legacy deletion. |
| Contracts | Mixed ownership remains exclusive at scale; detailed/anchored identities and active obligations persist, while anonymous routine populations use qualified coarse state; capacity limits pause instead of suppressing births; objective audit facts remain distinct from fallible memory; final narration consumes immutable evidence. |
| Tests/experiments | Expanded G01/G02/G05/G10–G12/G14–G17 at declared scope, quota/corruption/recovery/fresh-process controls, cross-system causal ablations, entity-transform follow tests, long-run state-growth analysis and independent producer/consumer/projection review. G22 qualified larger spatial extents, source/state paging and long structure histories; keep G17 population cost distinct from spatial area cost. G23–G26 within release scope, long carrier/project/rule histories and cultural variation without forced convergence or guaranteed renaissance. |
| Acceptance evidence | Release manifest, exact executable/runtime/configuration, every gate result and qualification limit, scalability/retention plots, reproducible failed cases, user walkthroughs, link/provenance checks and final missing-threads disposition. |
| Failure response | Freeze release candidate and correct named authority; rerun affected and integrated gates. Do not hide unexplained behavior behind better prose, unqualified background approximations, downsampled missing failures or a cosmetic final PASS. |
| Documentation updates | Final scope/status map, source/decision/research indices, release acceptance limits, retention/migration instructions, deferred ambitions, known failures and exact next authorized action. |
| Next-stage unlock | A separate explicit release/adoption decision may promote the rebuilt product and archive the old production role. Passing this roadmap does not authorize push, deployment, deleting the reference engine or claiming universal historical validity. |

## Gate ownership, change protocol and handoff

Every stage repeats the applicable identity/accounting/determinism/persistence/observer/bounds gates, but does not rerun unrelated expensive suites without a dependency reason. New biological/social claims need production-path witnesses as well as controlled negatives. A fixture-only outcome is reported as such; zero natural occurrence is neither automatically a defect nor proof of functionality.

At every substantive addition, removal, model decision, experiment and accepted stage, update `PROJECT_STATE.md`, the affected canonical architecture/assumptions, roadmap status, evidence links and [review/change log](REVIEW_AND_CHANGELOG.md) in the same reviewable change. Record exact tested revision or dirty-diff digest, commands, failures, untested claims and next action. Implementation is incomplete while documents claim behavior different from code.

An implementation agent may choose local names, containers, pure helpers and bounded optimizations inside the accepted stage when observable contracts remain unchanged. Changing entity authority, units/time, RNG scope, preserved information, scientific mechanism, acceptance criteria, single-language/product constraints or stage boundary requires an explicit decision record and appropriate scope review. Failed tests do not authorize moving a threshold; failed research access does not authorize invented evidence.

The exact next action is the separately authorized S0 work in [initial implementation plan](INITIAL_IMPLEMENTATION_PLAN.md): establish the isolated future-engine boundary, executable contracts and measured Rust feasibility while preserving the old simulator. Do not resume parked Task12 or treat the pending DIAG Phase3 review as accepted through this roadmap.

## R7 delivery deltas and limits

This integration specifies earlier registered gameplay gaps and the optional annex request. It adds no historical age or new initial task. Existing stage prerequisites, model gates and fixed samples remain binding.

| Stage | Added or clarified delivery | Existing task/gate |
|---|---|---|
| S0 | Failure-atomic child-run snapshot/rebase, logical RNG inheritance and no-op branch parity before player powers | T04; G01/G02, synthetic G27 subset |
| S2 | Persistent known-action intentions; care promise versus actual time; action-scoped grants/custody; conditional commitment revision; costly clarification; tiny qualified optional shelter addition, space/access and local repair; readable close-follow episodes and three bounded intervention families | T11/T11A/T12/T12A/T14A/T15/T16; G20/G21/G23–G27 early subsets |
| S2H | Preserve active grants/amendments/interpretations/intentions and material/space distinctions across eligible compression; no loss disguised as simplification | G14/G15/G16 |
| S3/S4 | Richer negotiation, supported expressive/exploratory activity and procedural transmission; bounded annex/component composition uses actual known operations | G12/G13/G23–G26 |
| S5c/S6 | Richer connected annexes/shared support, mixed-use complexes, repair/logistics and contested duties/property/inheritance; no automatic rights or aesthetic conservation regime | G21/G24/G25 with contextual qualification |
| S7 | Extend history volume and product breadth after proven first-slice readability; new sandbox operations only after their real executors exist | G17/G22/G27 expanded scope |

No-op comparison checks branch mechanics, not a claim that changed societies should have identical histories. Sandbox runs do not silently enter held-out empirical/biological ensembles. Five-card UI defaults, intention-switching behavior and access/review policies are explicit assumptions, not measured historical constants.
