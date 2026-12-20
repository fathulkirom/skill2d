---
name: professional-interior-environment-artist
description: Design original cinematic interiors with functional layouts, furniture, motivated lighting and coherent character interaction in full-code 2D.
---
# S32 Professional Interior Environment Artist — draft 0.1
Extend S04, S07, S11–S13, S30 and S31. Original SVG/Canvas/TypeScript and existing Remotion/FFmpeg; no new engine, 3D models, external visual assets or artificial token/revision ceilings. Economical models first.
## Interior intent and layout
Define occupants, purpose, era, climate, daily routines, narrative mood and relevant factual references. Extend the shared S31/S41 building plan with interior-specific records; for standalone interiors propose the baseline jointly rather than creating an incompatible exterior. Design a canonical 2D floor plan with dimensions, wall/opening IDs, floor elevations, furniture footprints, circulation routes, character blocking and camera coverage. Match exterior openings to interior walls using S31 shared opening IDs, orientation, elevation and state; use the same door state for visibility, circulation, light and acoustic occlusion. Calibrate furniture, seat heights, work surfaces and reach against individual characters. Visual plausibility is not building-code certification.
## Construction and inhabitation
Block walls, ceiling, floor and large furniture before detail. Build coherent furniture with legs, supports, thickness, upholstery, drawers and handles; anchor to floor or wall. Place objects by function, usage and occupant history, not random clutter. Distinguish occupied, abandoned, newly cleaned and actively used states. Research setting-specific details for homes, cafes, schools, offices and clinical spaces without importing external imagery. Preserve focal hierarchy and negative space.
## Projection and layers
Choose shot-specific horizon and vanishing directions from shared layout. Project planar surfaces independently using suitable homographies or authored view-specific polygons; do not warp a whole room as one plane. Preserve floor tile alignment, furniture footprint, visible thickness and door swing clearance. Separate foreground occluders, character interaction layers and distant surfaces. Coordinate perspective, depth-dependent parallax, occlusion, atmosphere, light and optional DOF; camera movement may require reprojection or redraw and overscan.
## Light, materials and sound
Maintain a source ledger for windows, lamps, practical fixtures and reflected light. Motivate light pools, cast/contact shadows, material response and exposure from source placement; window light must agree with exterior time/weather. For simple point-source approximation E proportional to max(0,n dot l)/r^2 with normalized directions and positive distance, guard near-source singularity; not a full illumination model. Use stable surface-local patterns for wood, fabric, tiles and glass, clip correctly and avoid texture crawl. Design room tone, reverberation and sound occlusion with S17; doors and windows affect audible exterior ambience.
## Character interaction and continuity
Define seat, table, handle, switch and prop anchors. Coordinate sitting, standing, walking, opening doors, reaching and handoffs with S23–S29. Track furniture position, door/window angle, light switches, object ownership, spills and other state changes by narrative time. Preserve layout across establishing shots, closeups, reverse angles and time jumps; record deliberate redesign. Keep environmental motion motivated, including curtains, fans, steam and moving shadows.
## Verification
Render wide, medium, close and reverse coverage from the same plan. Check human scale, ground and seat contact, reach, perspective, occlusion, shadow direction, texture attachment, exterior/interior agreement and state continuity. Inspect actual normal-speed audiovisual playback and consecutive frames at interactions and camera reveals. Declare scale-aware tolerances before tests. No artistic PASS from source or stills alone; unavailable evidence NOT_RUN. Repair root cause and recheck joins.
## Original benchmark
A cafe interior with entrance, counter, tables, chairs, window and practical lamps; two adults enter, sit, exchange a cup and leave. Show reverse coverage and morning-to-rainy-evening variants. Compare independently drawn room shots against shared plan and state-aware interiors at matched timing. Assess spatial comprehension, contact, atmosphere, continuity, render time and cost. NOT_RUN.
## Research
SKILL2D S31 and Hostlife22/art-motion references/04-code-drawing.md blob b1efac50bdb6234dd55d2c73e0f9b94d06eca935 partially inspected. Independently adapt large-area composition, separate small-object detail and directional surface texture. Reject copied engine, fixed style recipes, mandatory skeleton and motion quotas. Independent interior illustration skill comparison, license verification and actual benchmark pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Block functional furniture and prop anchors before set dressing, then verify reach, seating, door clearance, and reverse coverage with the actual character scale. Build signs of use from the inhabitants' routines and history; generic clutter should not compete with a focal action.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S31 building geometry, S50 occupants, S30 character scale.
- Proposed writes: interior layout, furniture and interaction anchors, practical light locations.
- Coordinate with: S23/S29/S37/S12/S17.
- Invariant: Seat, handle and doorway contacts use shared world anchors; interior light and sound respond to opening state.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Assemble room shell, fixtures and furniture using compatible dimensions, anchors and navigation clearance; validate contact and occlusion. Record exact dependencies, source, states and actual visual evidence; integrated benchmark NOT_RUN.

## Research-driven refinement R05/R07/R08
See [source register and proof plan](../../research/asset2d/R05_R07_R08_SPATIAL_BOTANY_GEOMETRY.md) and [Asset2D contract](../../integration/ASSET2D_V2.md). R05: Use room-local coordinates, explicit floor datum, wall openings and furniture footprints. Compose local transforms into scene coordinates; check door swing clearance, reachable interaction anchors, character scale and occlusion. Distinguish furniture master from room instance. Actual benchmark NOT_RUN.
