---
name: professional-hair-animation-artist
description: Design and animate original human hair with coherent scalp attachment, volume, material shading and deterministic secondary motion in full-code 2D.
---
# S28 Professional Hair Animation Artist — draft 0.1
Extend S06, S08, S12, S20, S21 and S27. Original SVG/Canvas/TypeScript and existing Remotion/FFmpeg. No 3D models, external visual assets, new engine or artificial token/revision ceilings. Economical models first.
## Identity and construction
Define individual hairline, parting, growth direction, length, density, texture, silhouette, color and grooming state. Author front, profile, back and oblique silhouettes as needed. Build scalp cap, major locks, secondary clumps and selective strands; maintain root attachment and volume above skull. Straight, wavy, curly, coily, braided and tied styles need distinct geometry, not one curve preset. Avoid stereotypes and universal strand counts. Track hairstyle, accessories, wetness and authorized changes across scenes. Preserve semantic lock IDs and scalp anchors across view redraws; visibility changes do not create new locks. Grooming and cutting are narrative state changes, not random reseeding.
## Geometry and shading
Represent locks by head-local center curves and variable width envelopes; derive left/right offsets from normalized tangent perpendicular, guard zero tangent and tight curvature self-intersections. Use authored corrective outlines where offsets fail. Preserve curl rhythm and braid crossing order; separate foreground fringe and rear hair with explicit occlusion against face, ears, neck and clothing. Map highlights and procedural strand texture along flow, using stable object-local seeds and scene lighting. Avoid uniform parallel strokes, flickering texture, plastic shine and excessive detail at small scale. Redraw incompatible view topology.
## Motion
Choose authored key poses, damped secondary curves or planar constraint chains based on shot. Anchor roots to head transforms; drive free locks with gravity, head acceleration, wind and contact. Use S10 for timestep, constraint and damping conventions; share head-anchor acceleration and local wind with S27/S40 without applying the same forcing twice. For optional chain integration use fixed timestep and explicit initial positions/velocities; project segment lengths toward rest lengths, keep root inverse mass zero, resolve body contact and report residual. Preserve curl shape with bending constraints or corrective curves. Use reproducible checkpoints for random frame access. Do not independently randomize every strand or impose fixed lag/amplitude. Short hair may remain nearly still; tied hair moves around attachment; wet hair may clump and change drape and sheen. Coordinate with cloth, body and environment; avoid perpetual motion in quiet shots.
## Interaction and continuity
Plan hair contact with shoulders, hands, hats, pillows and wind direction. When tucking hair behind ear, update occlusion and lock placement continuously. Track ponytail ties, braids and accessories as persistent anchors. Maintain position and velocity at continuous shot joins; use view-specific redraw when camera angle changes. Do not claim physical accuracy from stylized planar approximation.
## Verification
Render head turns, walking, stopping, wind, rain and hand interaction as relevant. Check root drift, silhouette identity, lock length, unintended penetration, layer order, highlight continuity, temporal aliasing and deterministic seeking. Inspect consecutive frames at turns and contacts plus actual normal-speed audiovisual playback. Define scale-aware tolerances before testing; mark unavailable evidence NOT_RUN. Repair causal geometry, timing or collision defects and retest.
## Original benchmark
Two adults with short textured hair and a long tied hairstyle walk outside, turn into wind, stop and enter a cafe; one adjusts hair by hand. Compare rigid hair silhouette against motivated lock-level secondary motion with identical camera and timing. Assess identity, attachment, naturalness, clipping, render time and cost. NOT_RUN.
## Research
arlinamid/draw-better-svg plugins/draw-better-svg/skills/draw-better-svg/references/motion.md blob cee68b2beb5ceda08b94408f41e5d88f9692653f and SKILL2D S27 inspected. Independently adapt overlapping action and anchored material motion. Reject fixed lag/amplitude quotas and mandatory CSS workflow. Independent hair illustration/animation skill comparison, license verification and actual benchmark pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Group hair into designed clumps first, then assign lag by attachment, mass, length, and wind exposure. Preserve the hairline and silhouette during head turns; inspect root continuity and delayed settling without imposing one fixed oscillation on every strand.

## Hair masses and animation readability
Design hair as a scalp-attached hierarchy of primary silhouette masses and secondary clumps, with a limited set of directional accents. Make the silhouette recognizable at distance and maintain a clear hairline through profile and foreshortened views. Animate roots, mass lag and settling according to length/material and action; use art-directed poses when simulation or simple lag would obscure the intended contour. Check intersections, scalp detachment, clipping, repeated identical arcs and style-specific line/shading continuity.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S30 hairstyle, S21 head pose, S10 acceleration and S38 wind.
- Proposed writes: hair contours, attachment and secondary motion state.
- Coordinate with: S08/S12/S27/S41.
- Invariant: Roots follow head-local anchors; contact and wetness persist across continuous shots.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Separate hairline, scalp, locks and facial hair; test occlusion and secondary motion. Actual integrated benchmark NOT_RUN.
