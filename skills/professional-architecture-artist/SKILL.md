---
name: professional-architecture-artist
description: Design original cinematic architectural environments with coherent scale, construction, material and view continuity using full-code 2D.
---
# S31 Professional Architecture Artist — draft 0.1
Extend S04, S05, S07, S11–S13. Original SVG/Canvas/TypeScript, existing Remotion/FFmpeg; no 3D models, external visual assets, new engine or artificial token/revision ceilings. Economical models first.
## Architectural intent
Determine building function, era, geography, climate, occupancy, economic context and narrative role. Research actual typology where factual accuracy matters; distinguish invented designs from verified historical features. Establish footprint, floor levels, circulation, openings, roof drainage, wall thickness and human-scale reference dimensions. These are visual plausibility checks, not engineering or building-code certification.
## Construction and scale
Design coherent foundation/ground interface, walls, columns, beams, floors, roof, eaves, stairs, doors, windows, glazing, frames, sills, thresholds and service details as relevant. Align openings and floor heights across elevations. Avoid floating doors, unsupported visible masses, impossible stair access and decorative structural elements without purpose. Calibrate doors, steps and railings against individual character scale. Preserve functional variation rather than repetitive identical facades.
## Planar perspective and geometry
Maintain a canonical 2D floor plan and elevation drawings with named anchors. S31 is the building-envelope reference; reconcile interior partitions and circulation with S32 in the same plan revision. Use S42 for homography assumptions and degeneracy checks. For each shot choose horizon, vanishing directions and projection; use planar projective transforms for suitable facade surfaces, or redraw view-specific geometry. A homography maps homogeneous planar points p to H*p; divide by the third coordinate only when safely nonzero. Do not apply one homography across noncoplanar walls, recesses or roof planes. Use separate polygons and depth/occlusion for jambs, balconies, roof overhangs and reveals. Preserve straight lines and coherent vanishing directions where perspective requires them. No 3D meshes or renderer required.
## Material and detail
Build brick courses, timber grain, concrete joints, tiles, plaster, metal and glass in surface-local coordinates. Map patterns with perspective, clip to openings and avoid screen-space sliding or temporal aliasing. Use stable seeded variation, material-specific wear and weathering, appropriate detail at shot scale. Coordinate sunlight, cast shadows, interior window light, reflections and wetness with world state. Keep architecture subordinate to narrative focus where appropriate.
## Cinematic continuity
Track building ID, layout revision, opening state, signage, lighting, weather and damage. Exterior and interior views must agree on window/door positions and access. Share opening IDs, wall-local coordinates, floor elevations and opening state with S32; do not maintain competing floor plans. Camera moves use coherent reprojection or authored redraw, overscan and occlusion, not uniform layer translation. Preserve landmarks across reverse shots and day/night transitions. Test character entry, stair movement and door swing against plan.
## Verification
Render original wide, medium, close and reverse views as relevant. Check ground anchors, floor levels, perspective lines, relative dimensions, opening alignment, material mapping, shadow direction, clipping and camera continuity. Review actual normal-speed audiovisual footage and consecutive frames at reveals. Set scale-aware tolerances before testing; distinguish artistic plausibility from structural engineering. Repair root causes and retest. Mark unavailable evidence NOT_RUN.
## Original benchmark
Design a two-storey neighborhood cafe with adjoining shop, awning, recessed entrance, stairs and upper windows. Show exterior approach, entry, reverse angle and dry morning/rainy evening. Compare generic flat facade against coherent plan/elevation-based 2D construction with matched timing and camera. Assess spatial readability, material quality, continuity, render time and cost. NOT_RUN.
## Research
SKILL2D S07 and okalldal/svg-skill rich-svg-illustration/references/svg_composition_principles.md blob f1be7fa5470edd5d78de0812311bee5bda65c4a8 inspected. Independently adapt visual hierarchy, semantic depth and surface-local detail. Reject fixed palette, mandatory off-center composition and universal atmospheric color rules. Independent architecture illustration skill comparison, license verification and actual benchmark pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Anchor openings, floor elevations, wall thickness, circulation, and exterior correspondence in shared coordinates. Review both directions through a doorway and the same landmark from reverse coverage; architectural plausibility requires usable circulation, not decorative perspective lines alone.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S50 brief, S11 units, S42 projection, S41 location state.
- Proposed writes: building footprint, elevations, openings and structural visual anchors.
- Coordinate with: S32/S33/S13/S46.
- Invariant: Exterior and interior openings share IDs and dimensions; visual plausibility is not engineering certification.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Separate foundations, structural members, walls, floors, roofs, openings and utilities; validate scale, connections and assembled silhouettes. Record exact dependencies, source, states and actual visual evidence; integrated benchmark NOT_RUN.

## Research-driven refinement R05/R07/R08
See [source register and proof plan](../../research/asset2d/R05_R07_R08_SPATIAL_BOTANY_GEOMETRY.md) and [Asset2D contract](../../integration/ASSET2D_V2.md). R05: Model site/building/storey/space containment independently from reusable element definitions. Give each instance one owning spatial container and reference it elsewhere without duplication. Model opening as a host-wall cutout and door as a filling assembly with frame, leaf, handle and hinge/slide constraints. Validate elevation, opening fit and floor continuity. Adapt IFC semantics only, not BIM or 3D implementation. Actual benchmark NOT_RUN.
