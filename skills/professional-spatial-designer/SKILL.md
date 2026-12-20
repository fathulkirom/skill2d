---
name: professional-spatial-designer
description: Construct coherent dimensional full-code 2D spaces using perspective, ground-plane projection, depth ordering, occlusion, atmosphere and camera choreography.
---
# S11 Professional Spatial Designer — draft 0.1
Follow approved art direction and set identity. Economical models first without artificial token or revision ceilings. Use original SVG/Canvas/TypeScript with existing Remotion/FFmpeg; no 3D models, new engine or external visual assets.
## Spatial contract
Define world units, floor plane, landmarks, physical dimensions, camera viewpoint, horizon, projection and depth ordering. Distinguish world positions from screen positions. Use one-, two- or three-point perspective, orthographic or intentionally stylized projection as appropriate. Parallel world directions converge to their corresponding vanishing points under perspective unless parallel to the image plane. Keep construction guides editable. Calibrate people, doors, vehicles and furniture using shared anchors.
## Mathematical construction
Use [S42](../professional-perspective-projection-specialist/SKILL.md) as the detailed projection reference. The following level-camera formulas are local reminders; horizon equals cy under the stated level-camera convention.
For a level camera with downward-positive image y, camera height H, focal length f in pixels and positive forward depth Z, project ground point (X,Z) as x=cx+f*X/Z, y=horizon+f*H/Z. An upright object of height h at constant Z projects to height f*h/Z. These formulas assume a level pinhole camera and flat ground; use an appropriate planar homography or redraw for tilted camera, slopes and different projection. Reject points at or behind near plane. Use depth metadata and 2D projected contours, not 3D meshes. For planar surfaces map corners consistently and preserve texture orientation. Do not confuse digital zoom with camera translation.
## Dimensional composition
Combine separated semantic layers, depth-dependent parallax, consistent perspective, occlusion, atmospheric perspective, lighting, depth of field and camera movement as a coordinated capability. Select relevant cues per shot; parallax alone never establishes depth. For lateral camera displacement deltaX in the level pinhole model, screen displacement is -f*deltaX/Z; do not assign arbitrary layer speeds when geometric consistency matters. Recompute projection for camera movement, preserve ground contact and use overscan or redraw for reveals. Avoid stretching a flat layer to simulate a large viewpoint change.
## Occlusion and continuity
Track depth per object and per overlapping part where necessary; a single global layer order may fail for crossing actors or interlocking props. Use masks, split contours and local depth comparisons; handle depth ties consistently. Preserve entrances, routes, eyelines, screen direction and object permanence across reverse angles. Coordinate shadow direction, contact shadows, reflections and atmospheric attenuation with environment and lighting. DOF is motivated by focus distance and framing, not blanket blur.
## Proof and repair
Render actual code with near/mid/far scale anchors, moving characters and camera reveals. Inspect vanishing lines, projected sizes, foot contact, occlusion transitions, shadow continuity, edge coverage and normal-speed camera motion. Test world-to-screen mappings and deterministic frame access; compare expected projected landmarks against actual renders. Diagnose giant characters, toy vehicles, floating doors, sliding floors, cardboard parallax and perspective jumps at their source. Preserve approved shots and retest joins. No fixed revision limits.
## Original benchmark
Draw a street connected to a cafe interior with two adults at different depths, a bicycle, doorway and foreground occluder. Demonstrate lateral tracking, push-in and reverse coverage using consistent world anchors; compare flat layer motion against coherent projected motion. Inspect actual footage and record assumptions, tolerances, cost and time. NOT_RUN.
## Research
arlinamid/draw-better-svg references/form-and-light.md blob 131da1575b78dc4998e9cb203b96a031867e1561 inspected in part. Independently adapt perspective guides, cross-contours and combined depth cues; exclude fixed cue quotas, universal anatomy ratios and 3D construction implementations. MIT metadata previously observed, license file unverified. No upstream code or assets vendored. Comparative benchmark pending.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Lock world anchors and the camera model before distributing objects on screen. Check projected scale at near, middle, and far depth plus one moving reveal; if floor lines or feet slide, fix the world-to-camera mapping instead of adjusting each object independently.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S07/S50 layout, S41 world state, S42 projection.
- Proposed writes: world anchors, depth order and spatial constraints.
- Coordinate with: S13/S43/S46/S48.
- Invariant: World dimensions remain independent of screen projection; local occlusion can override global layer order.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Research-driven refinement R05/R07/R08
See [source register and proof plan](../../research/asset2d/R05_R07_R08_SPATIAL_BOTANY_GEOMETRY.md) and [Asset2D contract](../../integration/ASSET2D_V2.md). R05/R08: Define a spatial graph with containment, adjacency, portals and traversable paths. Store local-to-parent affine transforms; compute world transform by parent matrix multiplication, reject cycles and singular transforms when inverse mapping is required. Validate room-to-room continuity and camera-specific projection. Actual benchmark NOT_RUN.

## R09 network topology and physical space
See [R09 Electric Grid Visualization](../../research/asset2d/R09_ELECTRIC_GRID_VISUALIZATION.md). Model diagram nodes/edges separately from world-space equipment and building anchors. A left-to-right flow graphic is an editorial abstraction; it does not prove a real network is a single chain. In physical scenes, relate transformer yards, gantries, poles and buildings with a consistent camera, ground plane and depth order. Preserve topology state separately from object position, and mark unsupported jurisdiction-specific details unknown.
