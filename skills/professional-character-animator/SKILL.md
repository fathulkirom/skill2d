---
name: professional-character-animator
description: Animate original full-code 2D human characters with natural performance, locomotion, facial expression, balance and object interaction.
---
# S08 Professional Character Animator — draft 0.1
Use approved character design, director intent and actual audio timing. Economical model first, no artificial token or revision ceilings. Full-code 2D only; no generated sprites, 3D models or new engine.
## Performance and motion
Identify motivation, attention, emotional state and physical objective. Consume the shared beat and actor intent from S01/S03/S22; coordinate facial, body and prop tracks as one performance. A stimulus may produce delayed, suppressed, contradictory or absent visible reaction; do not add a gesture merely because narration mentions an emotion. Design key poses, breakdowns and transitions; choose timing, spacing, anticipation, arcs, follow-through and overlapping action based on intent. Use asymmetric gestures and motivated stillness. Avoid synchronized body-part loops, perpetual breathing effects and automatic exaggeration.
Maintain stable anatomical landmarks, limb lengths and local pivots. Use pose-specific contours and occlusion changes for bends and turns. Keep frame state deterministic and seekable. Use actual frame timestamps, not accumulated wall-clock updates.
## Locomotion and balance
Walk: establish contact, loading, passing and swing phases; coordinate pelvis shift, knee flexion, foot roll, arm counter-swing and head stabilization. Lock planted foot in world coordinates during stance, allowing deliberate heel/toe roll. Match stride displacement to root travel. Run: account for flight, landing compression and momentum. Turns and stops require weight transfer and appropriate foot placement. Sitting and standing require support transitions, pelvis path, torso lean and chair contact.
For planar two-link IK with root R, target T, lengths a,b, distance d, solve elbow/knee angle using cos(theta)=(d²-a²-b²)/(2ab) for the angle between forward bone vectors; clamp numerical roundoff, detect unreachable targets, choose bend branch consistently. Do not silently stretch limbs; adjust blocking or report reach failure. Handle near-zero distance and branch flips. IK is optional; authored pose curves may work better.
## Object and facial performance
Plan reach, grip, load transfer, release and recovery. During grip derive prop transform from hand anchor or solve hand against prop anchor, never conflicting independent tracks. Preserve ownership, orientation, occlusion and contact. Animate fingers as appropriate to framing. Coordinate gaze, eyelids, brows, cheeks, mouth and head turns with thought and speech. If lip sync is needed use measured phoneme/viseme timing, coarticulation and expression; do not map every letter to a mouth pose. Preserve quiet listening and reactions.
## Secondary motion and implementation
Hair, clothing and accessories respond to body acceleration, wind and contact; preserve attachment and material behavior. Use analytic curves or deterministic sampled simulation as appropriate, with explicit initial state. Keep root, joint, contour and prop transforms in coherent coordinate spaces. Render using existing Remotion/SVG/Canvas tools. Avoid fixed movement percentages, timing ratios and compulsory effects.
## Proof and repair
Inspect actual playback with sound and silent playback; inspect consecutive frames around contact, occlusion, direction changes and handoffs. Measure world-space planted-foot drift, hand-prop separation, limb length deviations and loop seams where relevant; define tolerances by scale and style before comparison. Diagnose sliding, popping, rigid torso, floaty weight, joint bulges and mechanical timing at their cause. Preserve approved shots and recheck neighboring joins. Stills and tests alone cannot establish natural performance.
## Original benchmark
A person walks toward a table, stops, reaches for a cup, lifts it, drinks, sets it down and sits. Include an intentional gaze change and reaction. Compare authored pose-to-pose and constrained IK approaches where useful. Evaluate balance, contact, silhouette, acting, timing and audiovisual continuity on actual rendered footage. NOT_RUN.
## Research
arlinamid/draw-better-svg references/motion.md blob cee68b2beb5ceda08b94408f41e5d88f9692653f inspected. Independently adapt joint attachment, animation principles, risk-window inspection and motion-ready structure. Reject logo timing presets, fixed lag/amplitude quotas, mandatory CSS workflow and 3D methods. MIT metadata previously observed; license file not verified. No upstream code or assets vendored. Further external comparison and actual benchmarks pending.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

For each action, make a pose sheet from the actual narrative beats and mark support, gaze, contact, and velocity at the joins. Use pose-specific redraw when path interpolation damages anatomy; inspect the whole action at speed before polishing individual frames.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S03 action intent, S06 identity, S23 constraints and S10 physical state.
- Proposed writes: pose tracks, contact events and ownership transitions.
- Coordinate with: S09/S17/S27/S46.
- Invariant: One authoritative contact constraint per interaction; resolve coupled hand/prop tracks before rendering.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Select compatible rig or authored redraw by style and action; preserve identity, contact, arcs and secondary motion; test actual footage. Record exact dependencies, source, states and actual visual evidence; integrated benchmark NOT_RUN.
