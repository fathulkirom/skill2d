---
name: professional-landscape-artist
description: Design and animate original cinematic natural landscapes with coherent terrain, hydrology, ecology, atmospheric depth and geographic continuity in full-code 2D.
---
# S34 Professional Landscape Artist — draft 0.1
Extend S04, S05, S07, S10–S13 and S33. Original SVG/Canvas/TypeScript, existing Remotion/FFmpeg. No 3D models, external visual assets, new engine or artificial token/revision ceilings. Economical models first.
## Geographic intent
Define region, climate, geology, elevation, season, land use, narrative purpose and camera coverage. Research actual geography and ecology when representing real locations; distinguish fictional composite and speculative landscape from verified facts. Establish canonical 2D plan, elevation profiles, ridge lines, valleys, watercourses, shorelines, paths and landmarks. Preserve scale between humans, trees, rocks and terrain.
## Terrain construction
Block dominant landforms and negative space before detail. Use authored profiles, contour polygons, seeded multiscale noise or combinations appropriate to style. For a height profile h(x)=base(x)+sum(a_i*n_i(f_i*x+phase_i)), document units, seeds, frequency and amplitude; constrain to intended landforms and avoid random jagged silhouettes. A planar elevation field may guide slope and drainage without constructing a 3D mesh. For sampled elevations estimate local slope with finite differences; handle boundaries and resolution. Shape cliffs, talus, ridges, erosion channels, soil and rock strata according to plausible formation, not arbitrary decoration.
## Water and ecology
S34 is the terrain and drainage-topology reference; S39 supplies liquid dynamics, S38 weather forcing and S35 plant-specific ecology. Keep terrain geometry distinct from mutable hydrological state.
Share terrain elevation, drainage connectivity and water boundaries with S38/S39; distinguish static terrain geometry from mutable water level and surface wetness. Map drainage from higher to lower hydraulic potential where appropriate; account for lakes, depressions, tidal or engineered exceptions. Connect tributaries, riverbanks, floodplains and outlets; do not draw rivers crossing ridges without a plausible channel. Design shoreline transitions, wetness and sediment according to conditions. Distribute vegetation by climate, moisture, altitude, exposure and disturbance; use stable seeded clustered variation rather than uniform grids. Research species and regional details when accuracy matters; avoid universal biome stereotypes.
## Dimensional composition
Separate foreground, near terrain, middle ridges and distant landforms by semantic depth. Coordinate consistent perspective, depth-dependent parallax, occlusion, atmospheric attenuation, motivated lighting, optional DOF and camera motion. For simple homogeneous haze use T=exp(-sigma*d), color=T*surface+(1-T)*airlight in an appropriate linear color representation; sigma nonnegative, d nonnegative. Adapt haze color to actual illumination, not universal blue. Reproject or redraw terrain-sensitive surfaces for camera moves; preserve overscan and landmarks. Do not treat layered silhouettes alone as proof of depth.
## Material and environmental motion
Use surface-local deterministic textures, directional marks and scale-dependent detail for rock, soil, sand, grass and snow. Avoid temporal shimmer and screen-space texture sliding. Coordinate wind, cloud shadows, foliage, flowing water, fog and weather with shared world state; quiet landscapes need not move continuously. Maintain contact geometry for walking, vehicles and objects. Sound perspective follows terrain, water, wind, vegetation and distance; no generic constant nature loop.
## Continuity and verification
Track landscape ID, plan revision, terrain anchors, water level, weather, time, season and land-use changes. Render establishing, ground-level tracking, reveal and reverse views where relevant. Check drainage connectivity, scale, contact, perspective, layer seams, texture stability, atmospheric depth and lighting continuity. Review actual normal-speed audiovisual footage and consecutive frames at camera reveals. Declare scale-aware tolerances before tests; mark unavailable checks NOT_RUN. No artistic PASS from equations or stills alone. Repair root cause and recheck joins.
## Original benchmark
Create an original tropical hill landscape with ridge, valley, river, footpath, scattered homes and forest edge. Show a walker approaching a viewpoint, tracking along a slope and revealing the valley in morning and misty rain. Compare generic layered mountains against geographically coherent terrain and motivated atmosphere with matched timing. Assess spatial comprehension, ecological plausibility, depth, naturalness, continuity, render time and cost. NOT_RUN.
## Research
SKILL2D S07 and Hostlife22/art-motion references/04-code-drawing.md blob b1efac50bdb6234dd55d2c73e0f9b94d06eca935 partially inspected. Independently adapt region-aware directional texture, large-mass composition and separate focal details. Reject copied engine, mandatory style recipes and motion quotas. Independent landscape illustration skill comparison, geography/ecology reference verification, license verification and actual benchmark pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Choose landform and water topology before distributing foliage, weather, or small texture. Validate drainage against the terrain and reveal the same ridge, channel, or path across camera changes; atmospheric depth should support geographic reading rather than erase it.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S50 geography, S11 units, S38 climate and S41 state.
- Proposed writes: terrain profiles, drainage, ecological zones and landmarks.
- Coordinate with: S33/S35/S39/S45.
- Invariant: Water routes and ground contacts follow shared terrain; distinguish fictional geography from verified facts.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Separate terrain, rocks, vegetation, water and sky; preserve horizon, scale, depth and weather compatibility. Record exact dependencies, source, states and actual visual evidence; integrated benchmark NOT_RUN.

## Research-driven refinement R05/R07/R08
See [source register and proof plan](../../research/asset2d/R05_R07_R08_SPATIAL_BOTANY_GEOMETRY.md) and [Asset2D contract](../../integration/ASSET2D_V2.md). R07: Select vegetation by habitat and species traits; distinguish fibrous/taproot and aerial-root silhouettes when visible. Assemble terrain, plant instances and water with shared scale and ecological plausibility; avoid uniform tree repetition. Actual benchmark NOT_RUN.
