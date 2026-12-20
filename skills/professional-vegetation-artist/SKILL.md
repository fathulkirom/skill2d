---
name: professional-vegetation-artist
description: Design and animate original botanical forms, ecological distribution, procedural branching and natural vegetation motion in full-code 2D.
---
# S35 Professional Vegetation Artist — draft 0.1
Extend S05, S07, S10, S12, S28 and S34. Original SVG/Canvas/TypeScript and existing Remotion/FFmpeg. No new engine, 3D models, external visual assets or artificial token/revision ceilings. Economical models first.
## Botanical design
Identify species or fictional plant type, growth habit, age, climate, season, light exposure and narrative role. Research actual botanical references when accuracy matters. Define roots, trunk/stems, branching habit, internodes, leaf arrangement, leaf silhouette, venation, canopy, flowers and fruit as appropriate. Distinguish palms, bamboo, broadleaf trees, conifers, grasses, vines and shrubs; do not apply a universal branching template. Preserve individual plant identity and scale.
## Procedural construction
Use authored curves, recursive branching, bounded rewriting grammars or clustered foliage geometry according to plant type. For planar branch direction theta and length L, endpoint=p+L*(cos(theta),sin(theta)); child starts at parent attachment. Use positive lengths, tapered widths, species-aware branching angles, asymmetric seeded variation and explicit termination by scale or complexity. No universal branching ratio. Maintain stable branch IDs, local pivots and coherent junction contours. Avoid disconnected leaves, repetitive fractal silhouettes and exposed circular joints. Draw major canopy masses before selective leaf detail; use view-specific occlusion and redraw where necessary.
## Ecological placement
Distribute plants using terrain, moisture, sunlight, competition, disturbance and human maintenance. Use deterministic clustered sampling or minimum-spacing sampling where justified; allow natural overlap and species-specific density. Anchor roots to terrain and distinguish exposed roots, vines, aquatic plants and potted plants. Maintain consistent plant locations across shots. Separate species/design from plant instance, growth state and visibility; camera reveals must not regenerate plant placement. Root anchors follow shared terrain; seasonal changes and removal require narrative-time state transitions. Adapt detail to projected size and focal importance, not arbitrary fixed leaf counts.
## Materials and lighting
Represent bark, leaf wax, translucency, veins, petals and wetness through original surface-local patterns, directional highlights and coherent shadows. Backlit thin leaves may transmit light; avoid uniform neon green or identical highlights. Use stable seeds, masks and appropriate antialiasing to prevent temporal shimmer. Coordinate canopy shadows, atmosphere and depth with S12/S34.
## Natural motion
Use S10 for oscillator integration, S38 for wind forcing and S34 for terrain/exposure constraints. Preserve botanical specialization and plant-local response. Use a shared spatial-temporal wind field with coherent gusts and local variation. For optional branch angular response I*theta''+c*theta'+k*(theta-theta0)=tau(t), declare positive inertia/stiffness, nonnegative damping and bounded forcing; use validated stable integration or authored analytic approximation. Keep roots fixed, propagate parent transforms to child attachments, preserve branch lengths where intended. Trunks, branches, twigs and leaves respond differently according to structure and exposure; avoid synchronized sine waves or mandatory perpetual movement. Coordinate rain loading, droplet release, contact, falling leaves and recovery. Use deterministic fixed-step states/checkpoints for random-access frames. Growth and seasonal transitions require motivated state changes, not uniform scaling of mature plants.
## Verification
Render close botanical details, medium plant silhouettes and wide landscape coverage. Check species plausibility, branch connectivity, root contact, leaf attachment, canopy volume, lighting, wind direction, collision, temporal aliasing and deterministic seeking. Review actual normal-speed audiovisual footage and consecutive frames during gusts; coordinate rustle and contact sounds. Declare tolerances before testing; unavailable checks NOT_RUN. No artistic PASS from source or stills alone.
## Original benchmark
Create a tropical roadside with palm, bamboo, broadleaf tree, shrubs and grasses in calm conditions, gusts and rain. Include a walking character brushing past foliage and a camera tracking reveal. Compare generic repeated vegetation and synchronized sway against species-aware geometry and coherent wind response at matched timing. Assess recognition, naturalness, attachment, depth, render time and cost. NOT_RUN.
## Research
SKILL2D S34 and arlinamid/draw-better-svg plugins/draw-better-svg/skills/draw-better-svg/references/motion.md blob cee68b2beb5ceda08b94408f41e5d88f9692653f partially inspected. Independently adapt stable moving-part IDs, local pivots and differentiated overlapping motion. Reject fixed timing quotas, CSS-only workflow and copied implementation. Independent botanical and procedural vegetation skill comparison, species reference verification, license verification and actual benchmark pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Differentiate plant species through branching habit, leaf mass, root placement, and exposure response before adding procedural variation. Use persistent plant identities across views and let wind propagate from trunk to branch to leaf; synchronous whole-canopy sway reads as a loop.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S34 ecology, S38 wind and wetness, S12 light.
- Proposed writes: plant geometry, rooted anchors and vegetation response.
- Coordinate with: S40/S44/S46/S17.
- Invariant: Root attachment and branch identity persist; wind forcing is shared with cloth and hair.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Separate roots, trunk, branches, leaves, flowers and fruit; author growth, seasonal and wind variants with stable identity. Record exact dependencies, source, states and actual visual evidence; integrated benchmark NOT_RUN.

## Research-driven refinement R05/R07/R08
See [source register and proof plan](../../research/asset2d/R05_R07_R08_SPATIAL_BOTANY_GEOMETRY.md) and [Asset2D contract](../../integration/ASSET2D_V2.md). R07: Model species-specific root architecture, stem nodes/internodes, branch attachments, petiole and blade geometry. Separate simple/compound leaves and alternate/opposite/spiral phyllotaxy. Growth extends tips and thickens woody stems separately; preserve attachment anchors and seeded variation. Test silhouettes and wind at multiple LODs. Actual benchmark NOT_RUN.
