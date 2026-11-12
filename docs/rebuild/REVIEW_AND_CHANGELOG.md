# Planning reviews and change history

**Current: revision 3, bands first with adaptive population detail at every scale.** The R1 sections below preserve the earlier review/delivery record; their TypeScript decision and 15-document counts are historical. The appended R2/R3 records supersede current recommendations, not historical evidence.

Scope: **documentation and read-only investigation, 2026-10-07**. No simulator implementation, build, model test, benchmark, commit, stage, merge, push or deployment occurred. Independent reviews here mean separate assistant reviewers with explicit scopes, not an external scientific review or the user's implementation-stage acceptance. Final checks below concern the planning artifact and preservation only.

## R1 review sequence and corrections

| Review / finding | Consequence | Integrated resolution |
|---|---|---|
| Repository/architecture AR01 | Cognition and knowledge could both write personal memory | `knowledge/` is sole epistemic owner; cognition owns policy/preferences and reads personal views. |
| Repository/architecture AR02 | Portable lots could have competing person/subsistence owners | `inventory/` owns extracted quantities/custody/journal; ecology owns in-situ stock; person lot references are derived. |
| Repository/architecture AR03 | A failed phase could leave earlier parts of the hour committed | Whole-hour reversible write set includes state, IDs, RNG, scheduler; archive/events defer until success. Fault-injection/retry checks required. |
| Science SR01 / FS04 | “Zero work produces no food” wrongly excludes eating held stock or receiving a transfer | G06/rules/roadmap/D04 distinguish new work-dependent acquisition from legitimate existing-lot consumption and transfers. Knowledge follows admitted evidence, not a blanket work prohibition. |
| Science SR02 | Conditional conception exposure could be compared to source age-specific birth rates | Keep generative conception opportunity separate from source-comparison births per defined age/sex person-time; conversion/data qualification required. |
| Science SR03 / FS01 | Half-step comparison could double forcing or artificially hold endogenous outcomes equal | Same integrated exogenous rain/PET/light and coefficients; scale rates/recompute state-dependent fluxes/hazards; constant-state hazard composition is a separate oracle. |
| Science SR04 / FS03 / coverage FC01 | Capacity stops could be omitted or counted as survival | G09 owns the censoring rule: every seed retained, suitable-regime capacity stop makes gate INCOMPLETE, full fixed-set rerun after declared budget increase or explicit preregistered scope revision. |
| Science SR05 | Cognitive eviction could be presented as harmless storage cleanup | Policy-visible memory compaction is a model event/assumption; 64/128/256 sensitivity. Observer-only retention requires exact causal parity. Active obligations stay retained. |
| Science SR06 | Specialization/exchange prerequisites risked a universal historical ladder | Sustained provisioning may use surplus or transfers; one-off exchange needs a real offer/goods, while repeated contact supports persistent networks. Engineering order is not historical inevitability. |
| Science FS02 | Trust/reputation/familiarity could be duplicated between social and knowledge | Social owns objective interaction/commitment facts; subjective estimates live only in knowledge and update from social outcome events. |
| Coverage FC02 | ADR-012 referenced an undefined V6 | Aligned with actual V0–V5 scenario set. |
| Coverage FC03 | Host constructors differed between architecture and plan | Both require ScenarioManifest plus ScenarioAssets; restore also receives verified assets. ID sketches aligned to opaque run/kind/sequence identity. |
| Lead integration LI01 | S0 promised worker/feasibility while task ownership put it at T15 | T04 creates the minimal worker/harness and W1-shaped allocation proxy; T15 extends into the real UI; proxy is never called full-model throughput. |
| Lead integration LI02 | Synthetic S2 preparation could be read as waiving accepted S1 or G10 | Isolated synthetic fixtures may proceed; integrated production coupling needs accepted S1, S2 exit/S3 unlock require declared G10 acceptance. |
| Lead integration LI03 | Future documentation-checker path and trace caps differed | Unified `next/scripts/checkDocs.ts`; up to 32 selected people, 32 detailed traces each, global 8 MiB ceiling. |
| Plan FR01 | Synchronous long advance can prevent the worker receiving pause | Queued target hour, bounded complete-hour batches, event-loop yield; actual in-flight pause test and same-history resume; no wall-clock causality. |
| Plan FR02 | Learning tests could pass only by injecting observations | T12 owns acquisition outcome→knowledge→next-choice witness, extended to care at T13 and travel at T14 after those executors exist; T14 owns contact/time-limited testimony delivery with refusal/no-contact/rollback controls. |
| Plan FR03 | Infant care could imply calories without a provider/transfer | T13 explicitly closes donor energy/water/capacity→feeding delivery→infant intake, with age/time/location limits, conversion losses and rollback; T05 qualifies rates. Care alone provides no nutrition. |

The initial architectural and scientific reviews were followed by separate final coverage, science and executable-plan reviews. Their scratch reports preserve original findings and, where received, reread closure notes. Their line numbers/hash snapshots identify the version reviewed before correction; the delivery manifest hashes the final files. No static reviewer can prove that these future mechanisms execute or reproduce empirical patterns.

## R1 remaining uncertainties and conditional decisions

These remain intentionally open, with named consequences:

1. **Missing input:** separate Rebuild Direction notes and the original indirectly cited Phase3 brief are unavailable. The three supplied documents are fully integrated; the missing-notes synthesis is incomplete. Material new platform/individual-agency constraints reopen ADR-001/002.
2. **Qualified parameter/pattern pack:** source research supports bounded abstractions and documents variation, but does not supply every ecological, fertility, nutrition, infant feeding, care or hazard coefficient. T05/RB-H/RB-E qualify them. G04/G10 cannot pass on synthetic defaults.
3. **Performance/toolchain:** selected TypeScript capabilities are documented; actual W1 capacity/speed is unmeasured. S0 measures a proxy, T16/G12 measures the model. Dependency versions/PRNG known-answer implementation are explicit S0 choices, not invented current capabilities.
4. **Model simplifications:** prescribed climate, static terrain, coarse ecology, policy/memory limits and omitted disease/fire/aquatic processes bound first-slice claims. Sensitivity and narrower scope are legitimate outcomes; hidden rescue is not.
5. **Legacy authority:** Phase2 acceptance is scoped; newer Phase3/final acceptance was not found. Protected Task12 and dirty spawn work stay unchanged. This planning package neither resolves those old gates nor resumes them.

No fatal unresolved planning inconsistency was found by the reviewers. Findings above are corrections to a specification, not repaired executable defects. The recommendation is **REBUILD**, with moderate workload-conditional confidence in TypeScript and explicit reversal conditions.

## Append-only planning history

| Entry | Date | Change / evidence / next consequence |
|---|---|---|
| PL-001 | 2026-10-07 | Established exact input hashes/coverage, instructions, 44 worktree registrations, accepted/candidate/protected boundaries and live remote versus cached refs. Captured pre-edit file-content manifest. |
| PL-002 | 2026-10-07 | Traced representative execution/food/demography/knowledge/ecology/UI paths and counted authored tracked source. Reconciled 36 current requirements, 47 old roadmap entries, 18 foundation/implementation programs, 29 additional ambitions and 18 DIAG lessons. |
| PL-003 | 2026-10-07 | Inspected primary human/methodology/ecology research and official tooling sections. Created source/assumption registers, derivation rules and explicit evidence backlog. No source pack or scientific acceptance fabricated. |
| PL-004 | 2026-10-07 | Selected REBUILD/TypeScript; authored authority/schedule/biology/ecology/knowledge/persistence/UI contracts, validation gates, staged roadmap and 16-task first-slice plan. Added 13 populated ADRs. |
| PL-005 | 2026-10-07 | Integrated independent architecture/science/coverage/plan findings, then cross-file propagation. Created root PROJECT_STATE, index and mandatory same-change documentation protocol; future docs checker only proposed. |
| PL-006 | 2026-10-07 | Final documentation/preservation verification and dated delivery snapshot; exact results appended below. Next authorized implementation action remains S0/T01 after a separate implementation request. |

Future entries must preserve previous claims as dated records. Append corrections with the affected source/decision/gate rather than silently changing a prior failed run to PASS. PROJECT_STATE remains a current compact summary and may be updated to point to the latest entry.

## R1 final verification record — 2026-10-07

**Document structure:** the final check reads all 15 canonical Markdown files, resolves 105 local links (including the two explicit heading anchors), checks code fences/trailing whitespace, enumerates unique source/feature/requirement/stage/task/gate IDs, and verifies populated ADR/stage fields. Results: 36 R requirements, 47 OLD entries, 18 X entries, 29 A ambitions, 18 D lessons, 45 audited features, 13 decisions, 16 tasks, 8 stages and 14 gates; no missing local target/anchor or schema field. External source URLs are counted, not falsely declared freshly accessible by a local-link check. Research access levels remain those actually recorded.

**Preservation:** full final comparison completed at 16:36:41 UTC. All 55,336 pre-existing tracked-content entries and 19 dirty/untracked regular-file entries matched their pre-edit SHA-256 hashes across 38 present worktrees. All 44 registrations, each inspected HEAD/branch and pre-existing status were retained. Exactly 15 authorized new Markdown files are present in the owner; root staged paths are empty; `git diff --check` has no output. No `next/` implementation directory exists. Source behavior, ignored caches/artifacts, directory-symlink target contents and filesystem metadata were not tested by this comparison.

The first preservation check returned one **listing-format mismatch**, with zero content-hash mismatches: the before manifest expanded `.cursor/rules/00-repository-map.mdc`, while the first after command summarized `.cursor/`. The checker was corrected to use `--untracked-files=all`, and the entire content/status comparison reran successfully. Both reports are retained; this was an evidence-harness formatting correction, not a repository change or a hidden failed source check.

**Independent closure:** science reviewer reread FS01–FS04 and the new infant-feeding contract and verified their documentation-level closure. Plan reviewer reread FR01–FR03, confirming the repaired contracts; the remaining small sequencing clarification was then applied and checked by the lead: T12 verifies acquisition learning, T13 extends to care/feeding, T14 extends to travel after those producers exist. Coverage reviewer independently confirmed FC01/FC02; the lead checked FC03 signatures in both documents. These are static review results, not future test passes.

**Evidence custody:** delivery snapshot includes `evidence/document-checks.json`, `evidence/preservation-report.json`, the original before manifest, first-format-mismatch report, checker scripts and original independent review notes. They are copies of scratch evidence, not a new authoritative planning location. A SHA-256 delivery manifest identifies final files. The repository's current canonical files remain uncommitted; scratch/output copies do not modify the reference worktrees.

**Not executed:** all proposed `next/` commands, legacy simulator/audit/build scripts, comparative language benchmarks, calibration experiments, G00–G13 and empirical validation. No old historical result is relabeled a fresh PASS. Final next action is the separately authorized S0/T01 described in PROJECT_STATE; documentation completion itself does not authorize implementation.

## R2 change and review record — 2026-10-07

**PL-007 — user correction.** The user clarified that most city inhabitants may remain anonymous, with life and causal consequences represented cheaply, while a fraction receives individual detail and historical remembrance. R37–R39 supersede the R1 interpretation that every human must always be a fully detailed agent. The separate missing Rebuild Direction attachment remains missing; this clarification is direct chat evidence, not a recovered file.

**PL-008 — propagated design.** Added [population/history](POPULATION_AND_HISTORY.md) as canonical owner. Updated state/index, reconciliation, architecture, research assumptions, strategy, roadmap, validation, change rules, initial tasks and ADR-014–018. Distinguish causal detail, identity anchors and recorded history. Background units perform constrained work, consumption, care, demography, movement and knowledge processes; they are not inert crowd counters. Preserve exclusive headcount and scarce carriers/caregivers across refinement, without fabricated private biographies. Camera/history selection does not alter causal behavior. Ordinary people may become individually represented before an attempt, including an unsuccessful attempt.

**PL-009 — strategy revision.** Selected Rust for engine, native egui/eframe workbench, CLI and ordinary tools/tests. This is a workload-based architectural recommendation, not a measured speed ranking or a user-imposed native-platform requirement. Browser delivery remains a revisit condition. REBUILD remains preferred with moderate confidence after explicitly reassessing REFINE under the now-permitted hybrid model. A bounded successful refinement prototype could reverse that choice.

**PL-010 — validation and scale.** Retain the small all-person W1 reference and add S2H/G14–G17 for mixed ownership, approximation error, observer-independent emergence and a real-work 200k proxy. W2 varies detailed people and background records independently: nine configurations × three load regimes × five repeats. Only the center point owns provisional throughput/memory targets. No benchmark, city capacity or approximation quality has been established. Regional/urban behavior still requires later S5/S6 qualification.

| Review / finding | Correction and focused closure |
|---|---|
| RP01 / capacity bias | A technical inability to refine now rolls back/pauses the hour and preserves the opportunity/RNG for retry; it cannot become an in-world refusal or silently exclude ordinary candidates. Biological/social ineligibility remains a separate modeled outcome. |
| RP02 / RT02 lifecycle scope | Hour phase 7 now dispatches detailed identity/known-parent records versus anonymous integer-stratum births with care/exposure/resource consequences. Coarse turnover cannot certify named genealogy. |
| RP03 / RT03 event order | Phase 4 has a pre-intent refinement subphase, and phases 6/7 have ordered pre-execution identity hooks before their draw/cost/outcome. They belong to the outer atomic hour; demotion occurs safely at hour end. No post-success actor invention. |
| RP04 / duplicate gates | Removed duplicate G14–G17 rows; each gate appears once. |
| RP05 / benchmark axes | Initial tasks and validation now both require 9 configurations ×3 loads ×5 repeats, with the same center-only budget. |
| RT01 / workspace feasibility | T01 includes a minimal valid UI target before checking the four-crate Cargo workspace; T04 extends it. No Cargo project was created by this planning revision. |
| RT04 / navigation and checker | Updated current R39/A-D16 references, removed the duplicate authority row and unified the proposed checker command's changed-file manifest. |

Separate population and technical reviewers reread only their findings after correction and reported documentation-level closure. Their original findings and closure notes are retained with the final delivery's R2 review evidence. This is not scientific peer review, runnable verification or acceptance of a future implementation.

**Documentation checks:** the staged package passed its structural/local-link check at 17:17:36 UTC: 16 documents, 118 local links, two heading anchors; 39 R requirements, 47 OLD entries, 18 X entries, 29 A ambitions, 18 D lessons, 45 audit features, 18 decisions, 16 tasks, nine stages and 18 gates. No duplicate tracked IDs, missing required fields/targets, unclosed code fences or trailing whitespace were detected. A final canonical check is recorded in the R2 evidence export after installation; external URLs counted by this checker are not thereby retested.

**Custody:** the R1 delivery snapshot is retained. A before-hash manifest of all 15 R1 canonical documents guards installation of the 16-document R2 package against concurrent edits. Only the declared Markdown set is authorized to change; simulator source, existing instructions, protected worktrees, staged paths and Git history remain outside this revision. Final preservation and export results are recorded below after the checks run.

**Current limitations and next action:** missing source notes, qualified empirical packs, hybrid error margins and measured performance remain open. Native delivery is provisional. No engine/UI/CLI implementation, Cargo invocation, model run, G00–G17 result, legacy build or benchmark occurred. The next implementation action remains separately authorized S0/T01 with fresh checkout/preservation verification; this completed documentation revision is not permission to resume Task12 or dirty startup work.

## R3 band-first correction and design improvement — 2026-10-07

**PL-011 — priority corrected.** After R2's 16 guarded Markdown files were installed, the user clarified that the huge city scenario is distant and requested one population system from bands through kingdoms. The next message asked for independent engineering judgment and improvements. R2 installation completed, but its final preservation/export cycle had not run before this steering; its planned 200k benchmark is not an executed result.

**PL-012 — selected improvement.** Universal ownership/identity/history contracts do not imply a universal detailed/background fraction. Small bands may keep most or all members detailed because caregivers, kin, rare skills and current obligations matter. Historical anonymity alone never demotes a person. The fully detailed comparator is a configuration of the same engine, not a separate product. S2H verifies approximation on bands; it is not a future city-model replacement. Exact small transfer fixtures establish the boundary without building distant scale infrastructure.

**PL-013 — propagated scope.** R40/R41, C22 and ADR-019 record the correction. Updated population authority, current state/index, strategy, architecture, roadmap, validation, assumptions, rules and initial tasks. W2/G17 population/matrix/budget commitments are removed from S0–S4/S2H and deferred to S7 after S5/S6 prerequisites. Band milestones require their own life/ecology/knowledge/care evidence, not urban throughput. Rust/native remains provisional long-term engineering judgment, not a claim that bands need Rust.

The original R1 export and R2 installation evidence remain historical. The final R3 delivery carries the accumulated review notes and fresh document/preservation checks. No simulator source, Cargo workspace, runtime test, benchmark, Git history, protected worktree or legacy acceptance status is changed by this documentation revision.


## R3 final verification record

Documentation and preservation were checked after guarded installation of all 16 canonical Markdown files. The local document checker found zero errors: 16 files, 120 local links, 2 heading anchors, 41 current requirements, 19 decisions, 16 initial tasks, nine stages and 18 gates. External URLs were counted, not retested by this local check. A focused independent R3 review checked band-first scope, adaptive detail, one-engine continuity and deferral of city gates; findings/closure are retained in the delivery evidence.

At 2026-10-07T17:31:53.780373+00:00, all 55,336 original tracked-content hashes and 19 original dirty/untracked regular-file hashes matched across 38 present worktrees. All 44 registrations and their inspected HEAD/branch/status were retained. The authorized addition set is the same 16 planning Markdown files; root staged paths are empty and the preservation checker reported no errors. All four supplied input files separately matched their original hashes. Ignored artifacts/caches, directory-symlink contents, filesystem metadata and simulator behavior remain outside this comparison.

The final delivery contains fresh canonical document and preservation reports, installation guards, original before manifests, focused review notes, a byte-identity export manifest and an integrity-checked ZIP. Final hashes include this appended record. R1 remains a preserved historical delivery; the R2 review/install records are carried as history inside R3. No engine code, build, model test, calibration or performance benchmark was run. No implementation or legacy work was resumed.


## R4 requirements registration — 2026-10-07

**PL-014 — record, do not redesign.** The user requested a coverage check for old and unfinished gameplay features, perception, ideas and failed execution, talks, dynamic funny/serious lived events, recording actual incidents and a pleasant close-follow UI. The user chose sandbox powers to change the world and introduce situations, then explicitly asked only to register requirements. Added R42–R49 and coverage status to INPUTS_AND_RECONCILIATION; linked that record from state/index. The R3 architecture, stage order, initial tasks, models, thresholds and provisional technical choices were not redesigned. Revolution and a leader's child dying to a wolf are recorded examples, not invented completed mechanisms.

This update is limited to four existing planning Markdown files. The coverage check used the current plan, the supplied historical records and focused legacy source; no application was run and no implementation/test/benchmark acceptance is claimed. The dated R3 delivery remains an unchanged snapshot; the R4 registration is a later requirements addendum.

## R5 map and material-place decisions — 2026-10-07

**PL-015 — explicit new delegation.** The user asked the lead to decide spatial scale/navigation, later realistic generation and imports, and persistent material buildings including nomadic needs. Added R50–R58, ADR-020–022 and three canonical owners. The R4 register-only restriction continues for unrelated gameplay; R5's expansion is specific to the new request.

**PL-016 — preserve the band foundation.** Independent architecture review found that S1 already needs a small seeded terrain builder; only realistic regional generation/imports defer. It also found a missing early shelter/thermal owner. Added the narrow T12A camp/kit/material/contained-heat/water slice, its research qualification and G20, while preserving W1's population, extent, horizons and existing thresholds. S5-only persistent-site/fire language is narrowed for this early slice. Wells, geological extraction and wildfire remain later.

**PL-017 — scale without camera-owned causality.** Four metric camera bookmarks are selected; large 128/512/2,048 km examples remain future candidates, not release defaults. Domain-wide hydrology precedes tile detail; immutable data/render paging cannot freeze causal state. Every structure receives persistent core geometry and unique embodied-material custody regardless of fame. G18–G22 and V8/V9 add scoped verification obligations, not results.

Research uses primary dataset documentation, archaeological papers and heritage records. Source access/coverage and modern/ancient, soil/geology, surface/terrain, orientation and material-aging limits are recorded in the new research owner. Exact thermal, labor, extraction, weathering and groundwater parameters remain qualification work. No simulator tests, benchmarks or scientific acceptance follow from a written design.

**PL-018 — review corrections.** The focused R5 reviewer identified ambiguous within-hour shelter/exposure timing and portable assembly identity. The architecture now makes H+1 completion benefits prospective and requires interval coverage for occupancy/heat; boundary counterexamples enter T12A/G20. A portable assembly retains StructureId through packing/re-erection with new PlacementIds; complete salvage retires it, and later new construction links its predecessor/material lineage. Updated stale current-state counts. These are documentation corrections, not executed behavioral tests.

The focused independent recheck closed both material findings and reported no remaining material planning-consistency findings in its eight-file endpoint scope. The staged documentation checker passed with 19 canonical files, 144 local links, four heading anchors, 58 requirements, 22 decisions, 17 initial tasks, nine stages and 23 gates. All 47 legacy roadmap rows remain. The final delivery carries the review fingerprints, guarded installation record and fresh canonical/input/worktree preservation reports; those checks establish document consistency and preservation, not simulator behavior or scientific acceptance.

## R6 ideas, generative forms and meaningful mobile-band life — 2026-10-07

**PL-019 — broaden ideas explicitly.** The user requested solutions and proposals across practical, strategic, architectural and political domains, including failed and harmful ideas, not only invention. Added R59–R70, ADR-023–025 and four canonical owners. General idea/proposal/project records distinguish belief, commitment, action, outcome and interpretation. Social remains the single voluntary-commitment owner; projects references it. R6 supersedes earlier register-only limits only for the requested topics.

**PL-020 — open forms with bounded mechanisms.** Architecture composes qualified components/operations; government composes roles/rules/practices. Historical style/government labels cannot select causal packages. Physical analysis and actor beliefs remain separate; solver limitations cannot be presented as experimental failure. Practical mathematical competence, notation, measurement, theory and formal disciplines are distinct. Counterfactual forms and revivals are permitted without automatic historical eras.

**PL-021 — nomads have culture at the first slice.** Added T11A for known-action ideas/projects and T14A for costly teaching, stories and selected ritual/meaning; T12A carries practical shelter engineering. Early thought does not require formal philosophy, writing or cities. Starting repertoires remain context-specific and source-qualified. Existing W1/V3/G09 population, seed, horizon and threshold contracts remain unchanged; G10's expanded cultural scope needs qualification. New G23–G26/V10–V11 use explicit early/later subsets.

Three focused research passes and root reading produced 23 indexed source records with access/locator/interpretation limits, including disclosed overlap with earlier evidence. R6's implementer note requires historical grounding and separates observation, inference, model assumptions and validation. No universal nomad template, ritual benefit, political ladder, shortage-to-raid rule, technique-to-theory equivalence or unlimited creativity is claimed. Sources are not a calibrated parameter pack; all RB-C01–10 remain open.


**PL-022 — independent review and closure.** A fresh contract review found two propagation omissions: inherited cultural state was absent from the initialization sequence, and several compact summaries still postponed all institutions. The corrected architecture/T10 initialize scenario-qualified practices, claims, values and uneven carrier access before observations/first policy; social commitments and minimal normative prescriptions retain separate owners. All cited summaries now retain minimal S2 prescriptions and extend richer institutions later. The independent scoped recheck closed both findings, retained W1/G09 unchanged, and recorded current file fingerprints. A separate historical/evidence review found no material overreach in its four-owner scope; its optional J02 participant/context clarification was added and rechecked. The readable overview received a further bounded consistency review with no material mismatch.

The staged package check passed with 23 canonical Markdown files, 186 local links, four heading anchors, 70 requirements, 25 decisions, 19 initial tasks, nine stages and 27 gates; all 47 legacy roadmap rows remain. External URLs were counted, not retested by this local checker. The R6 delivery carries the reviewers' scopes/fingerprints, guarded installation evidence and fresh canonical/input/worktree preservation reports. These establish document consistency and preservation only: no simulator, runtime test, benchmark, structural certification or empirical gate acceptance is delivered. All ten new research tasks remain open.

## R7 optional annexes and delegated design-gap closure — 2026-10-07

**PL-023 — explicit delegation and selected scope.** The user requested optional crude/neat annexes and delegated missing-gap decisions to the assistant. R71/R72 record those requests. GD01–GD10 explicitly attribute additional decisions to assistant judgment: physical additions/space/maintenance; situated promises/access/understanding/intentions; and concrete first-slice observation/intervention. The review targets connections in the existing plan, not unlimited new feature families or implementation.

**PL-024 — physical and social seams.** Annexes use real assembly/phase identity and material custody, with zero-annex cases. Shared fabric/support/access and incompatible space demands resolve across affected structures. Maintenance uses observed concerns or learned routine and actual local effects. Care promises no longer appear as hard physical impossibility constraints; terms, grants, interpretation, reservations and behavior have distinct owners. Continuing intentions can persist or be reconsidered without mandatory productive work. Added B10–B12 qualitative source records with modern/site-specific limits; no new empirical rates or scientific acceptance.

**PL-025 — first-slice player experience.** Added one canonical player owner, ADR-026–028 and G27 on existing V0/V2/V10 fixtures. Close-follow episodes separate facts/accounts/perspective and survive ordinary reversals/losses within retention. Three finite powers use ordinary domain executors, a paused fresh child RunId, complete reference mapping, independent stores and inherited logical randomness; a no-op child must match normalized parent continuation including future allocations. Forcing edits respect the daily model. Existing 19 tasks absorb concrete changes; no new initial task or change to fixed G09/G10 quantities.


**PL-026 — independent review and stale-summary repairs.** A fresh contract review found no material defects in its branch/RNG/archive, transaction, social/physical, shared-space and historical-knowledge scope. It compared 12 exact R6 lines and confirmed the original V3/G09/G10 quantities and related samples/criteria unchanged. A separate product/evidence review found stale current summaries: an R1 TypeScript conclusion, an unmarked R1 individual-only conflict disposition, pre-R7 owner headers and B01–B09 coverage despite the three additions. These were corrected with explicit supersession rather than silently changing old input facts. The readable report received a separate consistency skim. Review scope, exclusions, closure and content hashes accompany the R7 delivery.

The staged document checker passed with 24 canonical Markdown documents, 202 local links, four heading anchors, 72 requirements, 28 decisions, 19 initial tasks, nine stages and 28 gates. All 47 legacy roadmap entries remain. External links were counted, not revalidated by this local checker; the new B10–B12 source accesses are recorded separately. The export includes guarded installation, fresh canonical checks, supplied-input hashes and the original tracked/dirty-work preservation comparison. These are planning and preservation evidence, never implementation, native walkthrough, empirical validation or benchmark results.
