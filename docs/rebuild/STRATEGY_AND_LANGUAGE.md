# Strategy and language decision — revision 3

Status: selected planning recommendation after the user's 2026-10-07 clarification, not implementation or a measured performance result. **REBUILD in Rust**, with a native desktop workbench, hybrid population and selective historical recording. This supersedes the earlier TypeScript/browser-first preference and universal detailed-person interpretation. [Population contract](POPULATION_AND_HISTORY.md), [decision history](DECISIONS.md), [architecture](ARCHITECTURE_AND_MODEL.md).

## Why the answer changed

The original choice gave substantial weight to the existing browser UI and a small individual-reference workload. Those were provisional product assumptions, not a user requirement to preserve the browser. The user allowed a causal background population rather than requiring every life to be a fully detailed biography, then clarified that large cities are a distant scenario and bands come first. The same population contract must work at every scale; it does not impose the same detailed/background ratio. The earlier argument that anonymous/coarse representation was categorically unacceptable no longer applies.

Removing names alone reduces recordkeeping, not policy/interaction cost. The revised design independently controls detailed actors, local background units and historical retention. Population size does not prove TypeScript impossible or Rust fast enough. Rust is selected for a proposed native simulation product with explicit data layout/allocation and future concurrency options; there is no claimed speed multiplier, benchmark win or guaranteed 200k capacity.

## Rebuild versus refinement, reconsidered

| Destination | Concrete approach | Benefit | Remaining cost / decision |
|---|---|---|---|
| REFINE legacy | Retain accepted DIAG baseline; introduce detailed people alongside band populations; split band state into local heterogeneous units; add exclusive ownership and promotion; connect new histories/UI | More credible than under the former all-person requirement; existing aggregate concepts and real resource/knowledge paths are useful | Band-wide demographics/knowledge do not yet provide the joint state, anchors, exclusive mixed ownership or cross-resolution transactions. Terrain/representation defects and UI coupling still require coordinated changes and revalidation |
| REBUILD replacement | Establish one hybrid-capable state model, then independent ecology, functioning bands with a small detailed comparator and qualified local compression; urban material flows are distant | Scope can be kept small while ownership and approximation become explicit from the beginning; no new-engine sunk cost yet | Must re-earn known mechanisms; new language/UI costs; approximation can mask wrong biology unless reference/adverse tests precede scale |

**REBUILD remains the recommendation**, but its justification changes. At accepted `80bb005f6bf9856720ac07d3acbae9e4a57c677f`, `BandDemography`/`demography.ts` own aggregate cohorts and `knowledgeCarriers.ts` is projection-only. Those facts are not proof that aggregates are bad. They show that the existing engine is not already the requested hybrid engine: representations cannot currently exchange exclusive body/knowledge/care ownership as required. A clean replacement is judged the clearer route to those contracts, with moderate confidence. A small successful refinement prototype could overturn that cost judgment; the old blanket “individuals versus aggregates” argument cannot.

Preserve legacy code, accepted evidence, negative cases, physical-unit/coverage lessons, resource receipts, movement/fission conservation and presentation ideas. Do not promise a line-by-line port, old-save continuity or two permanent production engines. The approximate 150k simulation-subtree claim remains defensible under the audit's denominator; size is not a rewrite criterion.

## Exactly one authored implementation language

| Candidate | Strength for this revised product | Cost / uncertainty |
|---|---|---|
| **Rust — selected** | Native engine, CLI, tests and egui/eframe UI can all be Rust; explicit ownership/layout and native execution suit long-running simulations | New UI/toolchain; map usability, allocation costs and simulation speed must be demonstrated; borrow checking does not enforce demographic conservation |
| TypeScript | Strong fit if direct browser delivery is the dominant requirement; current workflow and browser inspectors familiar; hybrid behavior is feasible in principle | Earlier recommendation was product-convenience-led, not a measured simulation-speed result; runtime allocation and transport need profiling |
| C# | Credible managed/native application and simulation alternative with broad tooling | Managed allocation costs still need measurement; another UI/toolchain migration without a demonstrated advantage here |

Native desktop-first is an **architect's provisional product choice**, not a retroactive statement that the user required native delivery. If running directly in a browser is mandatory, reopen ADR-015 before implementation. No new Rust core plus TypeScript UI: Rust owns authored engine, interface logic, tests, benchmark/qualification tools and migrations. TOML/JSON/Markdown and asset formats are data/configuration. Native/framework dependencies may contain other languages and must be inventoried; no custom shader language or hand-written JavaScript sidecar is silently introduced. Planning audit scripts are not product implementation.

Selected product boundary: `society-core` has no UI imports; `society-cli` runs the same core headlessly; `society-ui` is a Rust egui/eframe desktop workbench; `society-checks` performs Rust documentation/gate tooling. One simulation thread owns state initially, with immutable read models crossing to the UI. Parallelism first distributes independent runs. Shared-state parallel reductions require explicit order/parity tests before adoption.

## Band-first delivery and engineering judgment

The next product is a functioning band, not a city proxy. Use the same ownership and history contracts at all scales, while retaining detailed small-band members whenever their relationships, care or unique skills require it. Avoid a forced coarse quota, a second city engine and premature scale infrastructure. S2H qualifies approximation on small bands; it is a review/qualification step, not the point at which the population model changes.

Rust remains the selected long-term native architecture with moderate confidence, not because bands require it or because a future city count proves TypeScript inadequate. Early feasibility is evaluated against band workloads and a usable workbench. The native delivery assumption and migration costs remain explicit reversal criteria; no giant benchmark is needed to begin or complete the band foundation.

## Workloads and falsifiable budgets

Every number below is a declared engineering scenario, **not measured capacity or an anthropology parameter**. The physical calendar stays 365×24 hours. Total residents N, detailed active persons D, background records B, environmental cells, local edges and representation transitions are measured separately.

| Workload | Scope | Purpose / provisional budget |
|---|---|---|
| W0 contracts | 4×4 cells, 0–12 detailed people plus small synthetic background units | Exact ownership, physiology, mixed transitions and rollback; no realism claim |
| W1 detailed reference | 32×32 km, 1-km² ecological cells; 200 initial people/8 residences, 1,000-person technical stop; 120 years | Preserve small individual reference. On a recorded 4-core/16 GiB class desktop: ≥10 simulated days/s, ≤512 MiB RSS, 30 fps view and ≤250 ms active pause. Targets unmeasured |
| W2 deferred urban stress | Distant future, after regional provisioning and urban mechanisms exist; the earlier 200,000 example and D/B matrix are exploratory notes only | No active population, throughput, memory or repeat-count commitment. Preregister an appropriate real-work workload when this stage is authorized; not an S0–S4 gate |
| W3 exploratory regions | Several city/hinterland systems, declared finite population and map; 500-year stress only after supported submodels exist | No current pass promise or continent-scale validity claim. Freeze exact composition before running; do not infer world capacity from one city |

Future D/B values are computational probes, not a required percentage of famous people or universal household sizes. Small bands may be fully detailed; selective historical retention still applies. Technical capacity stops are incomplete results, not mortality/fertility rules. Expansion cannot suppress background innovation or retain only privileged actors. City-scale ability means sustained consequential background work and real flows, not allocating an array of 200,000 empty placeholders.

For currently scoped W1 measurements, benchmark five fresh runs per chosen configuration, recording compiler/build/hardware, warm-up, phase p50/p95/p99, longest atomic step, RSS/scratch, snapshot/archive cost and active-run pause. Include dense contacts, scarcity, migration and refinement bursts. Compare equivalent algorithms/semantics if a future comparative language experiment is explicitly authorized; a cheaper model is not evidence that a language is faster.

## Technical sources and what was actually read

Accessed 2026-10-07, selected official/maintainer sections only. Capability references justify feasible implementation paths, not performance or model validity.

| ID | Source and inspected locator | Use / limitation |
|---|---|---|
| T01 | [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html), About; [strict](https://www.typescriptlang.org/tsconfig/strict.html) | Original alternative's compile-time checks; no runtime guarantee |
| T02 | [MDN Using Web Workers](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers), worker context/messages/transferring data | Browser alternative and transport boundary; no throughput evidence |
| T03 | [Rust Book: Ownership](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html), opening/Ownership Rules/Memory and Allocation; [egui README](https://github.com/emilk/egui), Who is egui for / integrations | Ownership/lifetime model and Rust native UI option; not an allocation-free or speed claim |
| T04 | [Microsoft Blazor](https://learn.microsoft.com/en-us/aspnet/core/blazor/?view=aspnetcore-10.0), components/standalone WebAssembly | C# alternative; inconsistent version banners prevented a release-version conclusion |
| T05 | [Vitest Getting Started](https://vitest.dev/guide/), tests/configuration | Historical TypeScript option only; not the revised toolchain |
| T06 | [TypeScript from Scratch](https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html#runtime-behavior), Runtime Behavior/Erased Types | Types do not change JavaScript runtime semantics |
| T07 | [eframe](https://docs.rs/eframe/latest/eframe/#usage-native), native use/web compilation; [egui Painter](https://docs.rs/egui/latest/egui/struct.Painter.html), shape/text/image API | Rust native workbench/map route; actual dense-map usability still a gate, web delivery not assumed |
| T08 | [Rust std::thread](https://doc.rust-lang.org/std/thread/), module documentation; [Rust concurrency chapter](https://doc.rust-lang.org/book/ch16-00-concurrency.html), introduction | Native threads/channels capability; deterministic simulation order remains our responsibility |
| T09 | [Rust testing](https://doc.rust-lang.org/book/ch11-01-writing-tests.html#structuring-test-functions), test structure | Normal tests remain Rust; no tests executed here |

## Migration, confidence and reversal

Future code belongs in an isolated authorized checkout under proposed `next/`, not created now. Port concepts, selected assets and regression intent after contract/license review. Old saves remain with the old app. Coarse legacy saves still cannot manufacture named past lives; any later aggregate importer must declare lost information, schemas and new-scenario provenance rather than pretend compatible history.

Confidence: high that the user now permits active background/coarse population and selective recorded lives; moderate in this hybrid model and native Rust choice; unmeasured in its speed and approximation fidelity. Reopen strategy if a bounded legacy refinement proves these invariants at lower migration cost. Reopen language/platform if browser delivery is required, native UI feasibility fails, or measured workloads favor a credible alternative. Reopen aggregation if rare events, dependence or distribution tails cannot be preserved at acceptable cost. No such gap authorizes resuming Task12 or accepting DIAG Phase3.

## R5 spatial workloads and preserved platform choice

The [map contract](MAP_SCALE_AND_WORLD_GENERATION.md) adds close-to-country camera scales and later generated/imported WorldPacks. It does not change the selected Rust/native architecture or measured status. W1's 32×32 km and 1 km² ecology remain a small detailed-reference fixture, not the maximum product world. Candidate future 128/512/2,048 km extents require independent admission: at W1 ecology resolution their cell counts grow 16/256/4,096-fold. None is an S0–S2H acceptance workload or a promised default. Rendering detail and world simulation cost are separate. G12 retains current band budgets; G22 specifies later spatial measurements without claiming them achieved.
