# Research and assumptions register

Status: targeted inspected literature and proposed model assumptions, 2026-10-07. **Not a systematic review, calibrated parameter pack or validated simulator.** The canonical human source/assumption ledger is [Human evidence](RESEARCH_HUMAN_EVIDENCE.md): H01–H19, AH01–AH22 and RB-H01–RB-H12. This document adds ecology, energy and engineering assumptions and maps evidence to decisions. Technical references T01–T05 are in [language decision](STRATEGY_AND_LANGUAGE.md).

## Source and claim policy

For each claim separate (1) paper report, (2) interpretation, (3) simulation simplification, (4) uncertainty and (5) a challenging experiment. An accessible abstract cannot justify an equation from a paywalled method. Table/figure inspection here means text/caption/values, not digitized curves unless explicitly stated. Search snippets supplied leads; only inspected article passages support the entries below. All access checks occurred on 2026-10-07.

Primary research is preferred, but H04/H11/H17/H18 are identified syntheses/reviews, H05/H07/H19 include model experiments and H16 is an author response manuscript. These categories are not interchangeable. Contemporary populations are context-specific observations; no paper provides a universal prehistoric norm. No supplied legacy coefficient (factor100 nutrition, 7-day fatigue, 90-day recovery or 260-fauna cap) is adopted as empirical biology.

## Ecology and human-energy sources actually inspected

| ID | Authors, year, exact title and venue | DOI / stable source | Access and exact inspected material | Report / limit |
|---|---|---|---|---|
| E01 | Michael B. J. Harfoot, Tim Newbold, Derek P. Tittensor, Stephen Emmott, Jon Hutton, Vassily Lyutsarev, Matthew J. Smith, Jörn P. W. Scharlemann, Drew W. Purves (2014). **Emergent Global Patterns of Ecosystem Structure and Function from a Mechanistic General Ecosystem Model.** *PLOS Biology* 12(4), e1001841. | [10.1371/journal.pbio.1001841](https://journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.1001841) | Open full text; selected Model description/Functional Groups/Heterotroph Ecology, tables 1/2/6 descriptions, Discussion/Future Model Development: Ecology, Data, Numerical and Mathematical Methods. Supplements not inspected in full. | Plant stocks and animal cohorts support tractable trophic modeling. Authors discuss dispersal/cohort approximation and limited data-constrained evaluation. Supports an abstraction option, not Society Engine parameters or realism. |
| E02 | Dieter Gerten, Sibyll Schaphoff, Uwe Haberlandt, Wolfgang Lucht, Stephen Sitch (2004). **Terrestrial vegetation and water balance—hydrological evaluation of a dynamic global vegetation model.** *Journal of Hydrology* 286, 249–270. | DOI [10.1016/j.jhydrol.2003.09.029](https://doi.org/10.1016/j.jhydrol.2003.09.029); [article PDF](https://repository.geologyscience.ru/bitstream/handle/123456789/38906/Gert_04.pdf?isAllowed=y&sequence=1) | Accessible PDF; abstract, §§2.1–2.3, Fig.1 caption and Table1 (printed pp252–254 / PDF pp4–6). Not whole paper. | Daily coupled vegetation/water budget and limited water supply constrain ET. Regional bias and omitted human interventions limit transfer. No W1 hydrology coefficient copied. |
| E03 | Keenan Stears, Melissa H. Schmitt, Mike J. Peel, Tsumbedzo Ramalevha, Douglas J. McCauley, Dave I. Thompson, Deron E. Burkepile (2025). **Remotely-Sensed Game Trails Are a Behavioral Footprint That Explains Patterns of Herbivore Habitat Use.** *Ecology and Evolution* 15(1), e70792. | [10.1002/ece3.70792](https://onlinelibrary.wiley.com/doi/full/10.1002/ece3.70792) | Publisher abstract and §1 Introduction inspected. PMC challenge and institutional PDF timeout; full methods/results not credited. | Savanna trail-density/cover and observed feeding-vigilance association motivates testing resource/risk tradeoffs. It does not establish a universal causal coefficient or density optimum. |
| E04 | Herman Pontzer, David A. Raichlen, Brian M. Wood, Audax Z. P. Mabulla, Susan B. Racette, Frank W. Marlowe (2012). **Hunter-Gatherer Energetics and Human Obesity.** *PLOS ONE* 7(7), e40503. | [10.1371/journal.pone.0040503](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0040503) | Open full text; abstract, Methods/Subjects and Resting Metabolic Rate and Walking Cost, opening Discussion. Supplements not inspected. | Hadza study: 30 adults/11-day expenditure measurement; level-ground walking measured in14. Walking cost used mass×distance×cost per mass-distance; daily expenditure interpretation is more complex. No universal activity or terrain coefficient adopted. |

Additional discovery not used as evidence: Charnov (1976), *Optimal foraging: The marginal value theorem*, [UNM record](https://digitalrepository.unm.edu/biol_fsp/9/) inspected metadata only, article download not obtained; Wood et al. (2021), *Gendered movement ecology and landscape use in Hadza hunter-gatherers*, [DOI page](https://doi.org/10.1038/s41562-020-01002-7) inaccessible through publisher identity redirect. Retrieve main manuscripts before using their equations or gender-specific estimates. They are backlog leads, not parameter support.

## Consequential ecological and energetic assumptions

All selected abstractions are design choices unless explicitly called a reported measurement. Reported ranges are not adopted automatically.

| ID | Claim / mechanism; source exact locator | Context / evidence / reported range and units | Selected abstraction | Uncertainty and transfer limit | Alternative | Challenge / affected systems |
|---|---|---|---|---|---|---|
| A-E01 | Ecological representation, E01 Functional Groups and Heterotroph Ecology | General ecosystem model; stock/cohort traits, not a local density estimate | Plant functional stocks; integer animal cohorts with body reserves, explicit feeding/reproduction/death/dispersal | Local species behavior and cohort approximation unknown; no all-biome calibration | Individual animals, species population ODEs, more age classes | No-human flux and perturbation controls; compaction error; ecology S1 |
| A-E02 | Water–vegetation coupling, E02 §§2.1–2.3/Fig1 | Global vegetation-model method; PFT maximum transpiration 5–7 mm/day is that model's parameterization, not W1 default | Soil/surface buckets, daily forcing and water-limited growth/ET | Soil/rain/ET functions require local qualification; no groundwater solver | Two soil layers, explicit runoff routing, later aquifer | Drought/recovery and exact water accounting; world/plants S1 |
| A-E03 | Habitat use depends on food and risk, E03 abstract/Introduction | Observational savanna context; no causal range adopted | Local forage/water/risk inputs may affect cohort dispersal; response weights remain assumptions | Association cannot select a universal flight or migration law | Resource-only vs risk-aware dispersal | Predator-removal and matched-forage controls; fauna S1/S5 |
| A-E04 | Coarse ecology schedule | E01/E02 motivate multirate models, not our chosen period; no empirical period | 24-hour ecology updates, 1-hour human actions; climate stored daily | Aliasing and numerical artifacts possible, especially pulse predation/rainfall | 12-hour or finer ecological substeps; event-based acquisition | G05 halves timestep and compares matched forcing; scheduler/world/ecology |
| A-E05 | Movement must consume time and energy, E04 Methods/Walking Cost | Adult Hadza level-ground sample; measured cost units kcal/(kg·m); load/slope/children not qualified | Incremental motion cost tied to actual metres and carried/body mass; total daily budget decomposed to avoid double-counting resting costs | Cannot equate linear incremental walking with full daily energy expenditure; no terrain constant licensed | Empirical task curves; constrained daily expenditure model | Energy ledger, equal distance different load, resting control; people/movement S2 |
| A-E06 | Real hunting/gathering changes environment | User R16 + accounting logic; not an empirical harvest rate | Atomic in-situ stock removal→lot→intake, explicit processing/spoilage | Edible fraction/energy density/handling efficiency depend on material/practice | Detailed tissue/nutrient accounting | Duplicate extraction/zero labor/return loss controls; ecology/inventory/subsistence |
| A-E07 | Competition/predation response | E01 Heterotroph Ecology uses a Type III formulation | Select one predeclared response per scenario after S1 qualification; compare Type II versus III | Shape and parameters can dominate oscillations; no universal functional response | Ratio-dependent or explicit encounter feeding | Structural sensitivity, timestep and depletion constraints; fauna |
| A-E08 | Plant reproduction/regeneration/dispersal | User independent-ecology requirement; structural model assumption beyond E01's support | Finite live/edible/seed stores, germination and neighboring seed transfer; no minimum-stock refill | Plant rates, allocation and dormancy require scenario-specific evidence | Simpler biomass model with explicit colonization; individual plants only if needed | Local extinction without seeds/inflow stays extinct; restoration with seed inflow; plants S1 |
| A-E09 | Seasonal forcing and disturbance | E02 daily forcing; user world requirement | Prescribed local temperature/rain/PET/daylight; measured-data or declared synthetic scenarios | No simulated atmosphere or prehistoric regional inference; wildfire/disease initially excluded | Stochastic weather generator, coupled climate later only if needed | Multiple forcing realizations, drought/recovery; declared exclusion review; world S1/S5 |

## Engineering and uncalibrated behavioral assumptions

| ID | Choice / classification | Value or current policy | Why / affected contracts | Revisit and evidence |
|---|---|---|---|---|
| A-D01 | Calendar and space, engineering convention | 365 days/year, 24 hours/day; W1 1-km² cells and continuous metre positions | Simple physical clock; no adoption of legacy360-day rates; spatial queries use metric distance | Matched time/rate conversion and G05; different product geography reopens ADR-004 |
| A-D02 | Workload, provisional target | W0/W1 band-first workloads in revised strategy; W2/W3 distant scope deferred. At every scale distinguish total N, detailed D and background B; detail ratio is adaptive | Makes Rust/native and approximation choices falsifiable; no performance measurements | G12/G17; platform changes reopen ADR-015 |
| A-D03 | Individual initializer, synthetic scenario choice | W1 200 people/8 residences; age/kin/care/reserves qualified separately | Tests multiple affiliations, not “natural band size25” | Alternative founder composition; all seeds retained; source-based initialization before G10 |
| A-D04 | Bounded action policy, modeling assumption | Feasibility before weighted expected needs/obligations/costs; personal preferences | Explainable finite actions; unknown world excluded | AH19/RB-H07; compare satisficing/need-first vs scalar utility, weights not empirically fitted |
| A-D05 | Quantity competition, engineering arbitration | Proportional feasible extraction; keyed lottery for integer contested take | Prevent processing-order priority; does not model post-acquisition sharing | Permutation tests and alternative rivalry/access models at S3 |
| A-D06 | Storage vs psychology | Architecture's tie/memory/practice/trace caps are computational bounds, not empirically estimated cognitive limits | Active obligations exempt; policy-visible memory eviction is explicit model-affecting truncation, distinct from diagnostic retention; no silent deletion of causal state | Memory sensitivity, disk quota pause, separation of eviction and behavioral forgetting; ADR-009 |
| A-D07 | Numerical tolerance | `1e-9×max(1,scale)` transaction; `1e-6×max(1,input)` annual | Floating accounting error budget, not allowed biological food creation | Analytical oracles, accumulated residual and scale tests; precision refinement before tuning |
| A-D08 | Multi-generation capability | 48/64 suitable-run successes at120y is provisional product gate G09 | A falsifiable initial capability test; not empirical extinction probability | G10 still mandatory for empirical claim; finite-world boundary/capacity sensitivity |
| A-D09 | Reproduction/care/health coupling | No universal constants selected; source-pack qualification required | Avoid unexplained births, double-count mortality, free caregivers | RB-H01–04; controlled fixtures permitted first; empirical acceptance blocked until closed |
| A-D10 | Innovation representation | Finite compositional grammar; no global research points/time unlocks/runtime LLM | Effects need a physically valid detailed or qualified background attempt; individual-dependent outcomes refine before resolution; no claim of unlimited novelty | Domain performance evidence RB-H09; S4 fail/no-benefit/transmission/loss controls |
| A-D11 | Dynamic governance | No universal marriage, altruism, leadership or war preset | AH03/AH09–13 preserve competing explanations | Scenario policies documented; social-research gates precede quantitative generalization |
| A-D12 | Determinism scope | Same build/schema/config/seed/commands/target/numeric/representation policy | Floating runtime variation unmeasured; exact wider scope cannot be assumed | Cross-platform matrix before extending guarantee; ADR-008 |

## Revision-2/3 approximation assumptions and qualification

| ID | Claim / source authority | Selected abstraction and uncertainty | Challenge / gate |
|---|---|---|---|
| A-D13 | User R37 permits active background population; H01/H02 describe model transparency/multiple-pattern discipline, not validity of this scheme | Adaptive local detail from bands onward, with no coarse quota; provisioning units retain joint age/provider/reserve/skill states where compression is qualified. Averages alone are insufficient; no tested approximation bound yet | G14 conservation and G15 detailed-reference/empirical pattern comparison, especially deprivation and dependency tails |
| A-D14 | Conditional materialization is modeling judgment, not a recorded historical life | Draw present state only from eligible retained joint state; preserve constraints and mark inferred age/unknown past; never invent genealogy | Boundary and round-trip cases; adversarial correlation/sole-carrier cases |
| A-D15 | Selective history follows user R38; detailedness and fame are separate | Ordinary opportunity counts can trigger refinement before outcome; history-only selection has no causal effect | G16 source-stratum/exposure audit, collective events, camera/history exact parity and no successful-actor-only sampling |
| A-D16 | Native Rust preference is a long-term engineering judgment, not a claim that band workloads require it | One language, native UI; no comparative speed evidence; B/D/edges/transitions independently measured | G12/G17; browser requirement or failed native feasibility reopens ADR-015 |

RB-HY01: define coarse sufficient state and subgroup split/merge rules for care, reproductive eligibility, skill overlap, poverty tails and migration; predeclare observable discrepancy bounds from empirical uncertainty and small-reference variability. RB-HY02: quantify emergence/refinement bias, identity/lineage loss and archive-selection effects. RB-HY03: qualify city labor/provisioning/transport and historical-record mechanisms when S5/S6/S7 are selected. These tasks block the corresponding model claims, not the documentation revision. No existing anthropology source certifies hybrid equivalence.

## Parameter provenance and worked conversions

Every future parameter row must contain `parameterId`, affected rule, status (`measured`, `estimated`, `calibrated`, `chosen default`, `synthetic fixture`), source/locator/context, original unit/time/exposure, original estimate/range/uncertainty, transformation, selected distribution/value, alternatives, sensitivity/gate and version. If not source-qualified, keep it an assumption. Configuration is not a substitute for justification.

**Synthetic mortality check, not a selected biological rate:** if annual death probability in a constant-hazard age bin is q=0.10, `lambda=-ln(0.90)` per year; on this calendar daily probability is `1-exp(-lambda/365)≈0.000288617` and an hourly interval uses `/8760`. Product of365 daily survivals returns0.90 (within numerical tolerance). Age boundaries split the integral; q=1 needs an explicit terminal rule, never a finite logarithm. Source all-cause mortality cannot simply receive extra starvation/violence hazards; residual-cause decomposition or baseline-only control must be explicit.

**Water accounting:** 1mm rain on1km² = `0.001m×1,000,000m²=1,000m³=1,000,000L`. Accessible drinking water is then constrained by routing/storage/quality/access; the entire precipitation amount is not an instant human reservoir. 5–7mm/day in E02 would correspond to5,000–7,000m³/day per1km² if applied over that full area, illustrating why units matter; those values are not adopted defaults.

**Food/energy:** future food record carries wet mass, edible fraction and metabolizable kJ/kg from the qualified material. `energy = wetKg×edibleFraction×kJPerEdibleKg`; each factor has its own provenance. A conversion from kcal uses4.184kJ/kcal. No implicit old factor100. Daily demand cannot be inferred from a single mean adult and multiplied by headcount when age/pregnancy/work differ.

**Travel:** for an E04-style level-ground cost `c` in kcal/(kg·m), incremental cost in kJ is `4.184×c×massKg×distanceM`; c is **not selected here**. Loads/gradients and children's capacities require additional data or explicit sensitivity assumptions; resting expenditure must not be counted in c and charged again.

**Sampling:** the human appendix explains adult/person-weighted vs camp-weighted band size and the impossibility of converting proximity directly to care or tournament rounds to years. Follow those definitions when comparing data.

## Claim-to-design map

| Design claim | Evidence / assumptions | Architecture / decision | Stage and falsifier |
|---|---|---|---|
| Stable detailed/anchored identities and local background; flexible affiliations | Revised user R37–39 plus R05–11, AH02/AH09/AH13; no empirical paper needed to justify user requirement | §§4,8,10; ADR-014/018 | S2–S3 identities survive death/leave/join/parent loss |
| Care/time/provisioning before survival | AH05–10, H04/H08/H09; RB-H01–04 | §§7–9; ADR-006 | S2 food present but no caregiver; competing dependent obligations |
| Personal limited knowledge and variation | AH14–19; A-D04 | §§9,11; ADR-003/007 | Change unseen truth; policy inputs/decision unchanged until observation |
| Independent ecology and human feedback | E01–03/A-E01–09; userR15–17 | §7; ADR-005 | S1 zero humans, harvest/shock, conservation, numerical refinement |
| Innovation local and fallible | AH14–18/H05/H12/H19; A-D10 | §11; ADR-007 | S4 impossible executor/no materials/failed teacher; loss and rediscovery |
| Explainable bounded reproducible workbench | H01/H02 methodological; T01–09 technical alternatives; A-D02/06/12 | §§3,12–15; ADR-008/014–017 | S0–S2 replay/observer isolation/performance tests |

## Research backlog and readiness

Human gaps RB-H01–RB-H12 are detailed in [human evidence](RESEARCH_HUMAN_EVIDENCE.md); they include actual source/data tasks and completion evidence. They remain open. Additional ecology/energy gates:

| Gap | Required work | Blocks | Completion evidence |
|---|---|---|---|
| RB-E01 W1 terrestrial parameter pack | Select a defensible study ecosystem; inspect plant phenology/production/edible fraction/regeneration and animal abundance/feeding/reproduction sources; qualify context/ranges | Ecological G04 empirical pattern bands and G10 coupled validation | Source-linked data, units, intervals, explicit missing parameters, held-out patterns |
| RB-E02 water/soil | Select forcing and soil storage/infiltration/ET parameterization with physical units; test basin storage/outlets independently | Quantitative hydrology realism; S1 synthetic accounting may proceed | Water balance and reference hydrograph or scoped bucket validation; climate uncertainty |
| RB-E03 travel/load/time | Inspect source supplements and load/slope/age-specific locomotion/foraging data; resolve incremental vs total budget | Empirical movement/energy acceptance at S2 | Task cost curves with uncertainty, time-use constraints, load/gradient holdout |
| RB-E04 predation/competition/dispersal | Compare candidate functional responses and local animal movement/energy sources | Stable and interpretable cohort dynamics | Alternative-model fits, timestep/grid/cohort tests, all failures reported |
| RB-E05 disturbance and breadth | Research fire, fish/aquatic resources, disease, soil nutrients, landscape engineering when selected scenario needs them | Generalization beyond narrow terrestrial first slice / S5 | Mechanism-specific sources, omitted-process sensitivity and scoped acceptance |
| RB-E06 validation statistics | Inspect formal stochastic-calibration/sensitivity/identifiability methodology before claiming inference precision | Formal statistical adequacy, not elementary ledger correctness | Registered analysis protocol, uncertainty/convergence diagnostics and independent evidence definition |

No full-text-access gap was hidden. The bibliography covers all requested domains at varying depth; quantitative physiology, fertility, ecology, memory and social transition rules remain provisional where evidence is insufficient. Research and engineering can proceed in parallel, but implementation success cannot close an empirical research gate by itself.

## R5 map, construction and exposure assumptions

New evidence and qualification tasks are owned by [RESEARCH_WORLD_AND_MATERIALS](RESEARCH_WORLD_AND_MATERIALS.md), IDs W01–W10, B01–B09, RB-W01–05 and RB-B01–05. These establish source capabilities/context, not calibrated world or thermal parameters.

| ID | Assumption / chosen design | Limit and qualification |
|---|---|---|
| A-D17 | Metric physical world; 0.25/4/64/1,024 m per logical pixel camera bookmarks; 1 km initial index keys | Navigation/index choices, not source precision, ecology resolution or speed evidence; G18/G22 |
| A-D18 | Finite versioned WorldPack; connected drainage before local generation; optional offline real-world adapters | Source epochs/CRS/datum/licenses/no-data and seed+version+hash provenance required; G19; no automatic ancient reconstruction |
| A-D19 | Every structure gets stable core/geometry/provenance; optional detail depends on causal need, not prestige | Compact state still grows with object count; no unlimited archive or unmodeled past; G21/G22 |
| A-D20 | A small nomadic shelter/fuel/contained-hearth/exposure vocabulary belongs to first band life | Thermal performance, fuel properties, assembly/carry/repair times and hazard rates remain context-qualified assumptions; T05/T12A/G20/G10. Synthetic coefficients prove contracts only, not physiology or universal nomad behavior |

Retain existing W1 and population thresholds. R5 changes the represented S2 survival system, so previously selected empirical patterns/thermal hazard decomposition must be reviewed before any new G10 acceptance; shelter, weather and mortality terms cannot double-charge the same exposure. Material appearance, physical degradation and structural failure require separate supported mappings and uncertainty, not one age-to-ruin formula. Future geological priors cannot be promoted into measured subsurface reserves.

## R6 cognition, generativity and institutions

[RESEARCH_IDEAS_AND_MOBILE_SOCIETIES](RESEARCH_IDEAS_AND_MOBILE_SOCIETIES.md) owns J/M/K/I sources and RB-C01–10. Overlaps with H03/H15/B01 are not independent samples. It adds explicit implementer requirements for source-grounded mechanisms and historically plausible counterfactuals.

| ID | Selected model / assumption | Limits and qualification |
|---|---|---|
| A-D21 | Bounded concerns, ideas, proposals and projects span known-action adaptation and invention | Candidate/attention/feedback rules and budgets are uncalibrated; no universal idea rate or optimality; RB-C02/03, G23 |
| A-D22 | Finite spatial/material/operation composition can generate unfamiliar forms | Versioned operators and qualified evaluators bound creativity; physics solver limits and actor knowledge are distinct; RB-C05/06, G24 |
| A-D23 | Rules/roles/practices own institutional causality; government/style labels are projections | No universal constitution or deterministic political ladder; no omniscient enforcement; RB-C07/08, G25 |
| A-D24 | Early meanings, ritual and practical quantitative reasoning; later possible formal traditions | No universal ritual benefit, writing requirement or number system; explanation differs from competence; RB-C01/04/06, G26/G10 |
| A-D25 | Cultural/history lineages have actual carriers and plural interpretations | Revival/attribution require retained evidence, no permanent global unlock or mandatory renaissance; RB-C09/10, G26 |

Adding meaningful practices changes time allocation, transmission and decision mechanisms. Revisit the declared S2 G10 pattern/parameter scope before acceptance; prior survival thresholds remain unchanged and cannot justify fabricated cultural coefficients. Comparative evidence is not calibration of every context. Formal philosophy or sociology later means separately represented sustained traditions/inquiry, not absence of early social thought.

## R7 bounded gap-filling assumptions

| ID | Choice / classification | Value or current policy | Why / affected contracts | Revisit and evidence |
|---|---|---|---|---|
| A-D26 | Optional assembly and space/interface granularity | Existing fabric alteration preserves ID; added assembly gets ID; one authoritative shared component; coarse spaces until partition is causally required | Annex/packing/access/maintenance accounting; ADR-026 | G20/G21/G24; RB-B01–04 for contextual costs/physics/detection; imported building boundaries can be uncertain |
| A-D27 | Communication/commitment/permission protocol | Expressed versioned terms and action-scoped grants; recipient interpretations remain private; no obligation becomes a physical wall | GD04–GD07; ADR-027 | G23/G25/G26; RB-C01/03/04/06/07, no universal property/comprehension/obedience rate |
| A-D28 | Intention persistence and reconsideration | Continue supported activity subject to declared review/switch rules and newly admitted evidence; actual rest/care/contact/exploration budgets | GD08; avoids hourly oscillation or compulsory productive work | RB-H07 and policy sensitivity/alternatives; stable-context and interruption controls; no universal motive hierarchy |
| A-D29 | Player product and branch defaults | Five-card compact strip, finite three-family S2 catalogue, fresh child identity mapping and inherited logical RNG | ADR-028; no narrative authority or independent mutable parent access | G27 native walkthrough plus G01/G02/G11/G16; UI budget is provisional product judgment, not model-event cap or scientific finding |
