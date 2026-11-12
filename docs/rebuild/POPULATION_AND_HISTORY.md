# Population, individual detail and historical memory — revision 3

Status: governing population contract, 2026-10-07, revision 3: one model from bands to kingdoms, with band-scale behavior first and large-city work deferred to a distant stage. No simulator is implemented. This is the canonical owner of population representation and historical selection. It supersedes the R1 demand that every inhabitant always have a fully simulated individual life. [Architecture](ARCHITECTURE_AND_MODEL.md), [decisions](DECISIONS.md), [validation](VALIDATION.md).

## What the user changed

The desired experience is a society whose inhabitants have consequences, with individual detail allocated where needed and only selected lives retained in historical records. Large societies can contain substantial active background populations; small bands need not. A bakery, its workforce, output, customers and neighborhood may matter without a biography for every worker. A previously ordinary worker may make a discovery, lead a dispute, migrate or enter another person's story. Their relevance must emerge from modeled activity, not from being preselected as a protagonist.

This clarification permits coarse population simulation. Historical anonymity by itself would not require coarse simulation: recording fewer biographies only saves history costs. Here both optimizations are adopted explicitly and tested separately. The former “every human must be a detailed agent” interpretation is withdrawn. Ordinary people still produce, consume, reproduce, care, exchange, learn, move and participate in collective outcomes. Background activity cannot be an inert population total or a source of free economic output.

## One model from bands to kingdoms

This contract applies from the first band onward. Bands, villages, towns and kingdoms use the same population ownership, physical accounting, identity continuity and history rules. A larger settlement does not activate a different ontology or require a new population engine. Minimal sharing/coordination prescriptions begin in S2; richer social institutions extend the same institutions owner over these people and local units later; political status does not create bodies or grant special cognition.

**Universal contract, adaptive detail—not a universal anonymous fraction.** Small bands may keep most or all members detailed because each caregiver, partner, hunter, injured person or rare skill carrier can matter and the cost is modest. Fully detailed runs are a valid configuration of this same model, with background headcount zero. Compress routine behavior only where a qualified local approximation preserves required distinctions; promote/refine when dependency or error demands it. Historical anonymity alone never justifies demotion. A person can have a rich simulated life and no retained chronicle.

First earn the band loop: acquire/share food, care, learn locally, travel, reproduce, age and die with visible consequences. S0 establishes mixed-capable ownership; S2 builds functioning bands and a detailed comparator; S2H qualifies safe aggregation and selective history on those small scenarios. Keep the implementation simple: shared contracts and small exact fixtures now, larger-scale partitions or performance machinery only after a measured need. No city-size benchmark or fixed background ratio blocks bands, their relationships or early culture.

## Three independent axes

| Axis | Representation | Rule |
|---|---|---|
| Causal detail | Detailed person or local background unit/subgroup | Determines how behavior is computed, not human worth or fame |
| Identity continuity | Detailed ID, compact identity anchor, or anonymous subgroup membership | Preserve established references; do not invent unmodeled parentage or a personal past |
| Historical visibility | Routine facts, selected event/actor record, later in-world remembrance | Selecting a story cannot change survival, competence or action opportunities |

A detailed person can remain obscure. A named person can later use compact causal state while their record persists. A background population can produce a collective event without an invented hero. A shop/site can have a persistent name and history while its workforce or ownership role remains anonymous. Rendered crowds are bounded visual proxies; they neither add inhabitants nor claim to be independently simulated lives.

## Background units actually act

Use locally situated household/provisioning units or small heterogeneous cohorts, associated with a residence, workplace/party, location and access context. “Household” is a model abstraction, not a universal family structure; unattached residents and communal/institutional units are permitted. Subgroups retain joint distinctions needed by current mechanisms: age/reproductive state, dependent/provider roles, reserves/health class, skill-carrier overlap, access and location. Do not replace these with one city-average hunger or intelligence score.

The background policy receives locally available information and allocates finite eligible person-hours among acquisition, production, consumption, care, travel, exchange and learning. It resolves the same physical stock and transfer constraints as detailed people. Routine work can be computed in batches without running a separate policy for each resident. A day of work creates only its actual output, consumes inputs and carries refusal/failure/depletion forward. The city does not receive bread because its population scalar is large.

Demography uses integer events with explicit exposed counts, age/reproductive categories, eligibility and elapsed gestation. Care and infant feeding need compatible capacity, time and real food/water transfers. Averages must not hide unsupported infants beside surplus adults. Where a selected mechanism needs exact pairing, pregnancy or a unique obligation, retain an anchor or finer subgroup; otherwise declare the approximation. Aggregate births do not establish named parents or an exact genealogy.

Background knowledge is local, heterogeneous carrier state: counts of qualified practitioners and necessary overlaps, source/confidence and contact exposure. It is not a union that every member can use. Two people each knowing one prerequisite do not establish one practitioner who knows both. Rare carriers/unique dependencies require anchors or refinement. Promotion or migration of a sole carrier changes capability at the source and destination.

This batch model is a new, testable approximation. Existing band-wide demographic/knowledge stores are reference lessons, not automatically an adequate implementation of it.

## One owner for every living body

The physical ledger is a disjoint partition:

`N_living = sum(background.exclusive_headcount) + count(living detailed persons)`.

Background headcount includes any compact anchored residents owned there. The identity registry is not a third additive population. An anchor maps to exactly one background subgroup or detailed record; it is never a second body. Residence, affiliation, city and occupational totals derive from this ledger, so the same person may appear in several descriptive categories without consuming twice.

The population module owns representation/location of ownership, transition journals and group demographic counts. People owns detailed physiology; inventory owns extracted lots; social owns actual commitments and affiliations; knowledge owns detailed and coarse epistemic state with different schemas. All cross-resolution changes commit atomically through the runner. Shared property stays shared: materializing a worker does not copy a household's pantry.

## Promotion and demotion

Promotion means detailing an already counted resident. At a designated pre-execution refinement subphase inside the atomic hour (architecture §6), before the identity-dependent draw/cost/outcome, select an eligible source subgroup; decrement its exclusive count and outstanding exposure/reservations; allocate or restore a stable individual ID; transfer only the admissible physical/epistemic/obligation state; update indices and references atomically. Promotion creates no birth, additional labor, food, competence or wealth.

For previously anonymous people, retained subgroup information determines a conditional present-state reconstruction. If only an age bin is known, a sampled age is modeled inference, not a recorded birthday. Retain the reconstruction seed, constraints and uncertainty. Never invent parents, childhood events, teachers or personal responsibility for every prior group event. Individual history begins at materialization, with legitimate known prior facts and explicit gaps. A display name is an identifier, not proof of an ancient record.

For an existing anchor, restore the same person and protected facts. Injury, pregnancy, known kin, unique practices, debts and active obligations cannot reset on representation changes. Demotion is permitted only when a compatible coarse owner can preserve every causally necessary fact and unfinished exposure. Otherwise keep the person detailed or stop/report the technical limit. No-time round trips conserve population, material, reserved time and protected references; any discarded microstate is an explicit approximation, not an exact-replay claim across different policies.

Initially both representations use the same committed-hour schedule. Background behavior is batched inside that interval. Daily/monthly skipping is a later optimization requiring interruption and exposure proofs; midday materialization cannot leave the same worker credited for a full coarse day and a detailed afternoon. Cross-resolution migration transfers bodies, cargo, reserves, relevant knowledge and remaining commitments, never just subtracts/creates census numbers.

## Who receives detail and whose story survives

Refine because the causal mechanism requires individual state, an unresolved interaction needs it, a rare carrier must persist or the current aggregation error is unacceptable. Eligible opportunities originate in **both** detailed activity and background exposure. A background craft attempt can nominate a participant from its eligible state; materialize them before resolving an individual-dependent attempt, pay its costs, and permit failure or insignificance. Selecting only winners afterward would bias history and duplicate success.

Public office or interaction with an already detailed person can justify identity continuity; it cannot grant better cognition, luck, food or immunity. No fixed roster of kings/philosophers receives all opportunities. Record refinement/emergence rates by source location, occupation/condition and eligible exposure. Equal opportunity to be represented is not a promise of equal outcomes despite different resources and constraints.

Record collective outcomes when that is the causal level: strikes, migration flows, craft diffusion, shortages or neighborhood change need not acquire a fictitious named author. Historical selection can preserve some named ordinary lives as well as institutions and notable outcomes. Formal archives, literacy and in-world record survival remain later mechanisms; the observer's compact event archive is distinct from what simulated societies remember.

Camera location, inspector selection and narrative verbosity never select the physical resolution policy or consume causal randomness. Opening an anonymous shop shows real aggregate state and known roles. It must not silently create a worker's past. A statistical vignette is labeled illustrative and cannot become evidence or causal state. Explicit user interventions that change simulation resolution fork provenance and are different from ordinary viewing.

Detail capacity is an engineering limit, not a “famous-person quota.” If a required refinement cannot fit, expand within a declared budget, slow wall-clock execution, or roll back and pause the hour with an explicit capacity result, preserving the opportunity and RNG state for retry; never silently discard ordinary candidates or prevent innovation to stay fast. History-only pinning preserves records without forcing extra action frequency. Where causal detail must remain, its cost is measured.

## Distant scale examples and what actually costs time

The earlier 200,000-person example is a distant illustration, not a current milestone, minimum capacity or accepted benchmark budget. Its exact population and D/B matrix will be chosen when urban mechanisms exist. For illustration only, a configuration could be 198,000 residents in background units plus 2,000 detailed people. This is neither a measured capacity nor a fixed 1% social rule. Benchmarks vary total population `N`, detailed count `D`, number of background records `B`, environment cells, local flow/contact edges and representation changes separately.

Two hundred thousand hourly person-policy calls would be 1.752 billion calls per 365-day simulated year. Two thousand would be 17.52 million, **plus** all background, environment, interaction and history work. This arithmetic explains the optimization opportunity; it predicts neither wall time nor a speed multiplier. Dense contact, routing and crisis-driven refinement can dominate even when D is small.

Use sparse local interaction graphs and neighborhood indices. Bulk work handles ordinary repeated transactions, with explicit distribution/access constraints. Render only visible geometry and bounded proxies; UI density is separate from how many residents exist. A city needs a supported hinterland/import economy, transport, employment/provisioning and material flows before its behavior is credible. A synthetic 200k allocation benchmark does not implement those systems.

## Acceptance and honest limits

Keep W1 fully individual as a small diagnostic reference within the same hybrid-capable engine; it does not impose full detail on every future world or force coarse detail on bands. Compare matched small ensembles against mixed/coarse versions under identical scenario meaning, including shortage tails, dependence, unequal access, carrier loss and migration. The reference is a diagnostic comparator, not historical truth. Exact conservation does not imply behavioral equivalence; same-build replay holds for the same resolution policy, not arbitrary changes of granularity.

New gates in [validation](VALIDATION.md): G14 exact mixed ownership/transition/exposure; G15 full-versus-mixed discrepancy and adverse tail cases; G16 camera/history neutrality and ordinary emergence; G17 distant large-population workloads after S5/S6 prerequisites, outside the initial band plan. No approximation error bound is invented today. Before implementation acceptance, qualify observables and preregister discrepancy limits using reference variability, empirical uncertainty and allowed product claims. Incomplete approximation evidence blocks large-city model claims even if throughput passes.

Exact ancestry and living generation3 remain observable only where lineage is actually retained. G09's old detailed-reference criterion must not be applied to coarse age turnover as if parents were known. Mixed models also report births, age structure, dependence, survival and renewal with explicit denominators. Both can fail honestly; neither gets rescue resources.

The design deliberately gives up a complete individual biography for every inhabitant. It keeps causal background behavior, stable identity when needed, ordinary emergence and a truthful boundary between modeled facts, reconstructed present state and unknown past. That is the revised product direction.

## R6 ideas, commitments and cultural carriers

The generalized idea/project process applies to ordinary people in every representation. Refine before a named originator, negotiator, teacher, target or institutional case requires identity; never pick success first and materialize a famous inventor afterward. Ideas can adapt known practices, fail, remain private or be rejected. Preserve active project commitments, norm disputes, unique procedures and relevant carrier/relationship facts through transitions, or retain required detail. Population and history policies cannot erase dissent or make anonymous people culturally inert.

Knowledge retains who has access to an idea/version or practice; a global content record is not universal understanding. Originator, adapter, sponsor, teacher, contributor and retrospective attributed author are distinct. Simulated authorship is recorded when modeled; unknown imported or anonymous pasts remain unknown. Event truth, personal memory and public stories can diverge without changing population, material or objective events.

## R7 continuity at social and material boundaries

Preserve active permission/commitment references, pending amendments, known communication repertoires and private continuing intentions across eligible representation changes. No old promise, role or tool claim silently transfers to an heir, new resident or replacement worker after death/exit. Bodies, goods, routes and unmet care retain their actual owners; later adjudication requires its own supported procedure. Aggregate only where these distinctions survive; a unique unresolved relationship can require an anchor or detail.

Annexes, shared spaces and complexes do not add people to the exclusive ledger. Episode cards, follow targets and player histories are projections defined by [player observation](PLAYER_OBSERVATION_AND_INTERVENTION.md), with collective authorship and retention gaps preserved. Parent/child scenario runs never share mutable people, memories or material stores.
