---
name: professional-prop-object-artist
description: Design and animate original functional objects with coherent geometry, materials, articulation and character interaction in full-code 2D.
---
# S37 Professional Prop & Object Artist — draft 0.1
Extend S05, S10–S12, S23, S25, S29 and S32. Original SVG/Canvas/TypeScript and existing Remotion/FFmpeg. No new engine, 3D models, external visual assets or artificial token/revision ceilings. Economical models first.
## Design and function
Define object ID, purpose, era, dimensions, material, mass assumptions, condition and narrative significance. Research actual construction when accuracy matters. Distinguish fictional designs from specific products. Build silhouette and major masses before seams, fasteners, labels and functional details. Author comparable front, side, top and oblique views where needed. Calibrate against hands, furniture and environment.
## Geometry and materials
Use S05 for contour construction, S42 for projection, S44 for surface mapping and S12 for light response. Keep functional thickness, openings, seams and articulation as geometry when silhouette or contact depends on them; do not replace functional structure with decorative texture.
Use planar polygons, curves, cross-contours, projected ellipses and view-specific redraw. For an orthographic projection of a circular disk with normal at angle theta to viewing direction, projected semiaxes are r and r*abs(cos(theta)); orient the ellipse consistently and handle edge-on degeneracy. This is not a general perspective projection. Preserve wall thickness, openings, handles, rims, hidden surfaces and occlusion. Separate glass, ceramic, metal, plastic, paper, fabric, wood and food with material-aware shading, bounded reflection/refraction approximations and stable object-local texture. Avoid identical gradients on unrelated materials.
## Functional articulation
Define part hierarchy, local pivots, joint limits, state and constraints. For a planar hinge, p'=a+R(theta)*(p-a), where a is the pivot; apply only to geometry in its rotation plane, redraw out-of-plane views. Model laptop hinges, drawers, switches, lids, bottle caps, scissors and handles according to function. Preserve contact and clearance, do not rotate parts around arbitrary bounding-box centers. UI state, button press, indicator light and sound follow actual action. For electronic devices distinguish illustrative interface from verified operation; avoid unsupported technical claims.
## Physical interaction
Define support surfaces, grip anchors, mass and friction assumptions, approach/contact/release intervals and prop ownership. During held intervals derive object transform from hand or solve hand against object, not independent competing tracks. For rigid planar grip p_world=t+R(theta)*p_local; solve t=anchor_world-R(theta)*p_local. For two hands resolve shared constraints and report residuals. Coordinate weight, inertia, impact, deformation, breakage and liquid response with S10/S29. Maintain correct occlusion around fingers and handles. Track state changes such as opened, filled, emptied, wet, damaged or moved. Use appropriate contact shadows and event-aligned Foley.
## Continuity and implementation
Maintain persistent IDs, canonical dimensions, part state, location, owner and narrative chronology. Separate object design ID from physical instance ID; identical cups may share geometry but not ownership, contents, wear or location. A reverse angle must resolve the same instance and state. Use deterministic procedural detail and random-access frame evaluation; do not reseed per frame. Reuse original geometry where appropriate without mandatory asset bank or universal rig. Adapt detail to shot scale and narrative focus. Preserve approved designs and invalidate only affected dependent shots when changes are authorized.
## Verification
Render neutral views, closeups, functional articulation and character interactions. Check scale, projected landmarks, hinge alignment, joint limits, grip residual, support contact, penetration, state continuity, material stability and deterministic seeking. Inspect consecutive contact frames and actual normal-speed audiovisual playback. Declare tolerances before testing; unavailable evidence NOT_RUN. No artistic PASS from equations or stills alone.
## Original benchmark
An adult opens a laptop, presses a key, picks up a ceramic cup, pours water into a transparent glass and passes it to another adult. Include a reverse shot and changed lighting. Compare generic independent prop transforms against functional geometry and contact-aware state at matched timing. Assess recognition, material distinction, interaction, continuity, render time and cost. NOT_RUN.
## Research
SKILL2D S25 and arlinamid/draw-better-svg plugins/draw-better-svg/skills/draw-better-svg/references/form-and-light.md blob 131da1575b78dc4998e9cb203b96a031867e1561 partially inspected. Independently adapt construction masses, cross-contours, surface-following detail and motivated shading. Reject 3D construction requirements, universal light-zone counts and fixed depth-cue quotas. Independent prop illustration skill comparison, functional reference and license verification, and actual benchmark pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Define a prop's physical instance, contact anchors, ownership, contents, and state transitions independently from its reusable design. At handoffs, solve the hand and object from one shared transform and show the load transfer before the original holder releases.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S50 design intent, S25 grip, S32 support geometry and S10 mass assumptions.
- Proposed writes: prop geometry, part articulation, support and ownership events.
- Coordinate with: S23/S29/S39/S17/S41.
- Invariant: Use one authoritative held-object transform; preserve dimensions, functional pivots and ownership.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Separate functional parts, material, attachment points, mechanisms and ready-to-use assemblies; validate held, resting, damaged and repaired states as applicable. Record exact dependencies, source, states and actual visual evidence; integrated benchmark NOT_RUN.

## Research-driven refinement R04/R06
See [source register](../../research/asset2d/R04_R06_CLOTH_MECHANISMS.md). R06: Define rigid mechanisms with pivot, axis, range, rest state and input/output coupling. Distinguish lever arm from visual object length; validate opening, closing and held states, contact and occlusion. Use exact asset version and editable component geometry. Actual benchmark NOT_RUN.

## R09 electrical infrastructure objects
See [R09 Electric Grid Visualization](../../research/asset2d/R09_ELECTRIC_GRID_VISUALIZATION.md). Keep transformer, circuit breaker, disconnect switch, bus, conductor and distribution transformer as distinct object types. A transformer changes voltage; a breaker interrupts current under an appropriate fault/protection condition; a disconnect switch isolates equipment and is not interchangeable with a breaker. Draw only the function supported by a source. Use generic silhouettes when voltage class and regional standards are unknown, and label schematic devices as illustrative rather than operational.
