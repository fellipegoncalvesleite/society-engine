# Human Nomad Simulator architecture map

Verified 2026-08-22 at `11f0859` on `checkpoint/dynamic-fission-provisional-successor-38`.

## Execution spine

```text
src/main.tsx
  -> src/ui/Root.tsx
     -> src/ui/App.tsx
        <-> src/store.ts (Zustand UI state and worker projections)
        <-> src/worker/simWorker.ts (authoritative live world)
             -> src/sim/runner/simRunner.ts
                  -> src/sim/world/generate.ts + mapEdits.ts
                  -> src/sim/tick/advance.ts
                       -> context/perception
                       -> per-band decisions and actions
                       -> encounters, demography, fission, viability, history
                       -> depletion and ecology
                       -> UI/history read models
```

`src/sim/runner/simRunner.ts` is deliberately shared by the browser worker and headless scripts. It constructs worlds, advances requested calendar steps, and creates bounded snapshots/projections. `src/worker/simWorker.ts` owns the authoritative running `WorldState`; the main thread builds matching static terrain and receives dynamic snapshots, lightweight overlays, and a selected-band projection.

## Source ownership

- `src/sim/world/`: terrain/world generation, hydrography, passability, seasonal state, ecology/depletion, and canonical world types.
- `src/sim/tick/`: day/season time and the production phase pipeline.
- `src/sim/agents/`: band state and behavior systems, perception/context, demography, mobility/fission, ecology interactions, knowledge, and bounded histories.
- `src/sim/rules/`: candidate generation, decision scoring/application, and decision records.
- `src/sim/knowledge/`, `events/`, `chronicles/`, `diffusion/`, `settlements/`: focused causal or historical subsystems. Inspect actual readers/writers before changing ownership.
- `src/sim/diagnostics/`: observer/diagnostic surfaces. They must not affect production behavior when disabled.
- `src/ui/` and `src/render/`: React/read models and canvas presentation. These are consumers, not simulation truth authorities.
- `src/store.ts`: UI selection, controls, snapshots, and projections.
- `src/architecture/graphData.ts`: human-readable architecture graph; update it when material system relationships change.
- `scripts/`: headless benchmarks, controlled fixtures, regression audits, mutation controls, and evidence tooling.

## Production seasonal contract

`advanceWorldByDays` runs daily actions around season boundaries. At a seasonal boundary, `runSeasonalCompatibilityTick` follows the documented production order:

1. Build context and perception-derived state.
2. Evaluate/apply each established band's decision in deterministic order.
3. Resolve post-decision range/encounter context, demography/fission, viability, and history.
4. Advance depletion, fauna, plant, and forest ecology once.
5. Derive final context/read models.

The current code documents a limited order-sensitive decision-history projection while requiring physical/causal state invariance across alternate processing orders. Do not generalize that allowance to causal state.

## Evidence model

Tests are audit-oriented rather than a single conventional unit-test suite. `npm run build` type-checks both TypeScript configurations and builds Vite. `npm run sim:benchmark` is the headless runner. Focused scripts encode subsystem contracts, controlled positive/negative fixtures, determinism, step-mode equivalence, import boundaries, and graph constraints.

Always inspect the focused script and its flags before use. Large historical PASS claims in `AGENTS.md`/`CLAUDE.md` describe earlier trees; they are not proof for the current working tree.

## Documentation freshness

The large historical `AGENTS.md` and `CLAUDE.md` are retained because they contain valuable causal contracts and checkpoint evidence. Their opening status narrative predates the current `11f0859` tip in places. Use `AGENTS.override.md` as the active concise protocol, then read only the historical sections and specs relevant to the task. If code, current focused audits, and old prose disagree, code and current evidence win.

