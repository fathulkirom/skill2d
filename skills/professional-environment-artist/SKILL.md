---
name: professional-environment-artist
description: Design and draw original cinematic 2D urban, rural, interior and natural environments with coherent perspective, materials, weather and animated world continuity.
---
# S07 Professional Environment Artist — draft 0.1
Follow project authority, art direction and approved set identities. Full code SVG/Canvas/TypeScript with existing Remotion/FFmpeg workflow; no external visual assets, generated images, 3D models or new engine. Economical model first without artificial token or revision ceilings.
## World design
Use S50 for production-design intent and S41/I02 for persistent world records. Integrate specialist geography rather than creating competing layouts: S31 building envelope, S32 interior fit-out, S33 routes, S34 terrain, S35 vegetation and S38 weather. Preserve local illustration guidance.
Determine geography, era, climate, function, occupancy and narrative mood. Map connected spaces, floor levels, entrances, windows, paths, obstacles and landmarks using consistent units. Establish horizon and vanishing directions appropriate to camera; distinguish world dimensions from projected sizes. Design reverse angles and camera reveals from the same layout. Use reference research for factual accuracy without importing visual assets.
## Environment construction
Block large masses and negative spaces before details. Build urban streets with coherent road widths, curbs, drainage, storefronts, building stories, signs and traffic paths. Build interiors around plausible circulation, furniture scale and practical light sources. For rural/natural settings, derive terrain contours, vegetation distribution, watercourses and paths from plausible local conditions. Use asymmetric silhouettes and meaningful variation, not uniformly spaced repeated props.
Separate foreground, midground and distant geometry into semantic layers with correct occlusion and sufficient overscan. Coordinate perspective, depth-dependent parallax, atmospheric attenuation, lighting and optional DOF; none alone proves depth. Reproject or redraw perspective-sensitive surfaces when the camera changes; do not slide all layers uniformly.
## Procedural surfaces and living environment
Use deterministic object-space patterns, irregular brush-like marks, region-specific palettes and directional texture following surface geometry. Preserve small objects and focal details independently from broad texture passes. Clip effects to appropriate surfaces; inspect compositing and transparency. Cache static artwork only when safe and keep animated state frame-derived.
Design weather as coherent world state: rain direction, wetness, puddles, drainage, reflections and visibility; wind direction and vegetation response; fog by depth; sunlight and shadows tied to time and sources. Use independently timed environmental activity (pedestrians, traffic, foliage, curtains, water) when motivated; allow quiet scenes. Preserve object permanence and continuity across shots. Consume specialist geography, terrain, route and weather records; newly visible geometry must resolve existing entities before proposing new ones. Do not independently regenerate world layout for a reverse angle. Avoid mandatory motion loops, arbitrary particles and random per-frame texture.
## Proof and repair
Render actual code in wide, medium and close coverage, inspect perspective, relative scale, silhouettes, material, contact shadows, reflection plausibility, edge seams and focal hierarchy. Review camera movement and environmental animation at normal speed; verify no sliding ground anchors, exposed layer edges, flicker or inconsistent weather. Diagnose specific defects and revise until acceptance or report blockers. Technical tests alone do not prove visual quality.
## Original benchmark
Create a connected neighborhood street and cafe interior, showing dry morning and rainy evening with consistent landmarks, pedestrian and bicycle paths, window light and wet-surface reflections. Compare original visual treatments and camera coverage. Record actual render evidence, model, time, costs and unresolved defects under external benchmark protocol. NOT_RUN until executed.
## Source study
Hostlife22/art-motion SKILL.md blob 1a92c90c5b548b0ce0f6787de7431c884044f882 and references/04-code-drawing.md blob b1efac50bdb6234dd55d2c73e0f9b94d06eca935 inspected in part. Independently adapt region-aware texture, separate small objects, compositing and deterministic detail principles. Exclude copied engine, generated character assets, style imitation requirements and motion quotas. License unverified; no source code/text/assets vendored. Further external comparison and actual benchmark pending.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Design the environment around what characters can reach, see, hear, and move through. Connect landmarks, routes, weather exposure, and practical lights in one layout; spend detail on story-bearing regions and leave low-information areas composed rather than procedurally crowded.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S50 location brief, S41 state and S42 projection.
- Proposed writes: environment geometry, landmarks and surface artwork.
- Coordinate with: S11/S13/S38/S40.
- Invariant: Camera reveals derive from shared geography; weather state is shared rather than independently randomized.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Assemble reusable foreground, midground and background assets with depth, occlusion, lighting and environmental states; preserve independent source. Record exact dependencies, source, states and actual visual evidence; integrated benchmark NOT_RUN.
