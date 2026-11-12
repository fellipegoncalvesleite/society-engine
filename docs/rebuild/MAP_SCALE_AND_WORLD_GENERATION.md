# One physical world, from camp to country

Status: R5 selected design, 2026-10-07. Requirements R50–R54 and ADR-020/021. Planning only: no map renderer, realistic generator, importer or performance result is implemented here. The user delegated these decisions. This document owns physical geography, navigation, map packaging and generation order; [structures](BUILDINGS_AND_MATERIAL_LIFE.md) owns constructed places and [research](RESEARCH_WORLD_AND_MATERIALS.md) records evidence and uncertainty.

## Physical scale and the four views

**Lock physical positions and lengths to metres, areas to m² and elapsed travel to simulation time. Pixels are a camera setting.** The same river, person, building and journey exist at every view. The initial product is a top-down map with terrain relief and metric footprints; a full navigable 3D interior renderer is outside this decision.

Use continuous zoom with four navigation bookmarks and three broad transitions. Default follow-band zoom is 0.25 metres per logical display pixel. Device pixel density changes sharpness, not physical extent. Users can zoom closer for inspection, fit the selected place, or fit the complete domain. The bookmark names describe useful views, not a guarantee that a particular country fits.

| Bookmark | Metres per logical pixel | Ground width at 1,920 logical pixels | What the UI emphasizes |
|---|---:|---:|---|
| Camp / follow | 0.25 | 480 m | People, shelters, hearths, carried work and actual structure footprints |
| Settlement | 4 | 7.68 km | Buildings/blocks, paths, village layout, fields and access to water |
| Region | 64 | 122.88 km | Settlements, routes, river systems, terrain and group journeys |
| Country | 1,024 | 1,966.08 km | Large geography, settlement symbols, selected flows and later political overlays |

The scale changes smoothly; these are bookmarks, not four separate worlds or simulation modes. Semantic detail changes by projected size, with hysteresis to avoid flicker. A small house can become a dot before a large temple does. Labels and selectable icons have minimum screen sizes, visibly distinct from actual footprints. Their exaggeration changes neither collision nor perception. Zoom around the pointer/selection and maintain the followed ID through transitions. Pan speed is proportional to visible ground extent; overview click-to-center and fit-to-selection make long navigation practical. Camera navigation never moves the selected band.

A local scale bar and unit-aware measurement tool remain visible. With georeferenced maps, scale is local to the displayed projection; country-wide distances use the declared geodesic/metric calculation, not a pixel ruler assumed exact everywhere. The 0.25 m view **does not claim 25 cm terrain measurements**. A 30 m source is still a 30 m source when enlarged. Unmeasured small terrain details are either visual decoration with no causal effect or explicit synthetic scenario geometry committed before simulation.

## Extent and coordinate frames

W0 and W1 remain unchanged contract/comparator fixtures: W1 is 32×32 km with 1 km² ecology cells. That is not the maximum game map, the default future country size or a requirement that every map use 1 km terrain samples. First establish meaningful band life at this bounded scale.

**Do not lock a large production default before measuring it.** Later regional experiments may try 128×128 km, then 512×512 km; a 2,048 km side illustrates a distant country-scale experiment, not a minimum release promise. At unchanged 1 km² ecological resolution these contain 16, 256 and 4,096 times W1's cells. Their costs cannot be erased by hiding pixels. A supported domain is finite, recorded in its scenario manifest and admitted against measured budgets. Map size and population are independent workload axes.

Synthetic worlds use a documented metric local frame; invented latitude is unnecessary. Imported worlds record horizontal CRS, axis order, projection, coordinate epoch where relevant, vertical datum, local origin, coverage and transformation version/error. Keep authoritative positions as stable region ID plus local metric coordinates; render with a floating origin. At wider georeferenced scales use declared regional frames and ellipsoidal distance/area calculations. One UTM zone or Web Mercator plane is not an exact global metric space. Region handoffs preserve identity, physical position, cargo and elapsed journey; they are not instant portals chosen by the camera. [PROJ geodesic documentation](https://proj.org/en/stable/geodesic.html).

Borders have explicit physical boundary conditions. Closed human bounds refuse unsupported travel; open outlets ledger water/material export. Journeys beyond a supported domain need a defined region transition or a disclosed scope stop. No silent wraparound or infinite unexplored resources. Extending the domain is a declared map/boundary revision; adding upstream catchment can legitimately change interior flow.

## Efficient drawing and simulation have different responsibilities

Select 1 km square keys as the initial spatial-index/storage partition, subject to profiling. This is independent of W1 ecological cells, source raster resolution and variable-sized render tiles. Cross-boundary objects have one authoritative ID/owner and multiple index references, never duplicates. River connectivity and routing cross these keys explicitly.

Immutable terrain layers have precomputed visual pyramids. Load only visible render tiles plus a bounded margin; simplify geometry, cluster markers and cache label placement. Read-only snapshots publish changed bounded regions/objects, not a complete world copy every frame. Cache keys include world/run/version and layer identity. Cache eviction, tile arrival and UI queries cannot draw causal randomness or create authoritative features. [OGC tile matrix sets](https://www.ogc.org/standards/tms/) support the multiscale tiling concept; they do not establish simulation performance.

The first finite worlds advance their whole causal domain. Weather, water, wildlife, people, resource depletion, structures and decay continue outside the camera. Later spatial paging or temporal aggregation needs an explicit, independently qualified execution policy, retained state and boundary exchange. Camera distance and historical fame are forbidden inputs. Loading an abandoned camp must reveal its actual intervening history, not start its decay clock. Analytical fast-forward requires a valid equivalence argument; interacting neighbors normally prevent a simple catch-up shortcut.

Use compact hot state plus sparse components and archived facts. Geometry rendering can simplify a building without simplifying consequential occupancy, storage, heat, damage or access. Detailed causal execution is required whenever the mechanism needs it, including an ordinary shelter. If necessary work or retained state exceeds capacity, stop at a committed boundary with an explicit capacity result. Do not freeze distant regions or silently remove buildings to preserve frame rate. Performance claims require G12/G22 measurements of RAM, disk, query/tile latency, stepping and adversarial transitions.

## One versioned world package

Generated and imported geography produce the same immutable **WorldPack** consumed by the engine, with mutable environmental and constructed changes stored separately. This avoids one engine for fictional maps and another for real places. Initial S1 packs may be tiny synthetic fixtures; regional realism comes later.

Each pack includes schema/generator version, seed and random-key policy, fixed domain/frame, source versions/hashes, observation/scenario epochs, layer units/native resolution/uncertainty, no-data masks, licenses/attributions, transforms/resampling methods, boundary exchanges, drainage/basin graph, material-occurrence assumptions and validation report. A scenario references a pack hash and explicit initial-state overlay. Save/restore verifies that exact pack, rather than silently fetching a newer map. Mutable excavation, construction, erosion where modeled and resource depletion survive reload as persistent deltas.

A seed alone is insufficient reproducibility. Fix algorithm versions, source assets, bounds, parameters and stable coordinate-based generation keys. Tile visitation, thread order and camera position cannot alter outcomes. Cosmetic variation has an independent key domain and no hidden causal effect. Changing a visual seed cannot move a usable stream. World generation completes/validates causal inputs before a run can depend on them; lazily decoded immutable data must yield the same committed world.

## Generation order and environmental placement

The selected later regional pipeline is:

1. Declare finite domain, scale, climate context, boundary conditions and geological provinces; generate regional relief/coasts or ingest qualified source relief. Geography is conditioned on plausible large structures, not independently randomized square tiles. No plate-tectonics solver is promised.
2. Establish connected drainage, watersheds, lakes/depressions and outlets across the required contributing domain **before** fine tile detail. Preserve basin elevation–area–volume and spill relationships. For a cropped real region, include upstream dependencies or explicit inflow series with provenance; a convenient fixed halo is not proof of completeness.
3. Derive or import climate forcing, soil and water properties with their own resolution and units. Terrain, climate and soil constrain habitat; imported climatology is not an hourly weather history. Generate temporally coherent forcing with declared uncertainty, not fresh independent weather per camera tile.
4. Place finite vegetation and animal populations/distributions in suitable habitat, then run the declared no-human spin-up. Include seasonality, accessibility and trophic dependencies within the supported ecology. Do not put balanced resources around each intended settlement or secretly reroll unsuitable starts.
5. Describe accessible surface materials and sparse subsurface deposits conditional on geology. Separate actual occurrence from what people can see, discover or extract. Resource quantities, quality, depth and extraction costs require explicit assumptions; a lithology map does not supply ore reserves.
6. Apply declared human initial conditions: capabilities, relationships, carried goods and known places. A scenario may intentionally choose a suitable starting area, but must state the selection rule and retain its denominator; it cannot later guarantee survival through resource spawning.

Minimal synthetic terrain/drainage already belongs to S1/T06. The realistic regional pipeline, expanded habitat diversity and extraction geology are S5 vertical slices, each needing its own qualified context. They are not prerequisites to starting band development. Artificial fixtures remain essential for known-answer hydrology, movement and exposure tests.

## Real-world places

**Yes: later support selecting a real region and importing its terrain and environmental evidence.** Build an offline importer/preprocessor with explicit provider adapters and local caches. Network availability, account status or an API change cannot interrupt the simulation clock. Begin with elevation plus hydrology; add independently qualified soils, climate and geological priors. Do not require every layer to come from one provider.

Candidate evidence sources are Copernicus DEM, HydroSHEDS/HydroRIVERS, GEBCO for broader coastal/bathymetric context, SoilGrids, CHELSA and GLiM. [The source register](RESEARCH_WORLD_AND_MATERIALS.md) records exact products, versions, terms and limits. Copernicus GLO-30 is a surface model that can include vegetation/buildings; it is not automatically bare ground. Coarse river networks omit small streams. SoilGrids predicts soil properties, not bedrock thickness. The inspected GLiM asset is a coarse 0.5° aggregate, not a detailed underground survey. Better regional surveys can replace a layer when available and licensed.

Keep imported evidence separate from synthetic completion and scenario overrides. Never resample a coarse map to fine pixels and call the added values observations. No-data, coast seams, vertical datum differences and contradictory water elevations must be resolved explicitly or rejected. Source precision sets supported physical claims.

Modern maps are a terrain starting point, not an automatic ancient reconstruction. Coastline, climate, river courses, vegetation and human alterations may differ by scenario date. Imported contemporary buildings require a separately authorized chronology-compatible structure layer; they do not appear in prehistoric scenarios by default. Construction date, materials, former use and people remain unknown when evidence is absent. A counterfactual start can be offered if labeled as such.

## Delivery order and evidence

S0 locks units, frames, pack identity, ownership and camera-neutral contracts. S1 supplies tiny seeded physical fixtures and autonomous ecology. S2 adds the four-view interface over the same band world, camp structures, exposure, fuel and water collection. S2H retains camera/history neutrality across population representations. S4 expands executable material practices. S5 builds regional generation, offline imports, geology, extraction, water works and settlement morphology in bounded slices. S6 adds culturally negotiated/institutional building use. S7 qualifies larger extents and histories.

G18 checks scale/frame/zoom neutrality; G19 checks regional generation/import provenance and physical consistency; G20 checks band shelter/heat/water; G21 checks structure/material lifecycle; G22 measures admitted spatial scale. Their authoritative definitions live in [validation](VALIDATION.md). None has passed merely because this design was written.
