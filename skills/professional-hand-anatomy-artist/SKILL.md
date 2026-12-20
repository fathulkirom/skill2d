---
name: professional-hand-anatomy-artist
description: Draw and animate anatomically coherent human hands, finger articulation and object-specific contacts using original full-code 2D geometry.
---
# S25 Professional Hand Anatomy Artist — draft 0.1
Extend S20, S22 and S23. Existing Remotion/FFmpeg, original SVG/Canvas/TypeScript; no 3D models, external visual assets, new engine or artificial token/revision ceilings. Economical models first.
## Anatomy and identity
Define individual wrist, palm, metacarpal fan, knuckle arc, thenar/hypothenar masses, webbing, finger lengths and widths, nails and asymmetry. Four fingers have proximal/middle/distal phalanges and MCP/PIP/DIP articulation; thumb has two phalanges with CMC opposition, MCP and IP articulation. Use character-specific proportions, not universal ratios. Preserve handedness, distinguish dorsal and palmar views, account for foreshortening and overlapping digits. Do not force five visible fingertips when occluded.
## Geometry and rig
Author hand-local landmarks and view-specific silhouettes for palm, back, side and oblique views. Use [S23](../professional-anatomical-rigging-specialist/SKILL.md) for shared transform conventions, FK/IK and residuals. Use hierarchical planar FK, constrained IK or authored poses as needed. For a finger chain p_k=p_0+sum_{j=1..k} L_j*(cos(A_j),sin(A_j)), A_j=sum_{i=1..j} q_i. Use consistent axes and positive lengths. Physical lengths are not projected lengths; use view-specific contours for out-of-plane poses. Preserve knuckle landmarks, asymmetric taper, soft pads and compression; recompute webbing and joint folds, avoid disconnected capsules and duplicate digits. Coordinate finger flexion and spread without hard-coded universal coupling. Thumb opposition requires palm-relative movement and contour changes, not just rotating a fifth finger. Apply unique masks and explicit depth order.
## Object interaction
Choose power grip, precision pinch, tripod grip, hook, lateral pinch or open palm based on actual object shape, mass, action and character. Define object-local contact anchors, surface normals where useful, wrist orientation, approach, closure, load transfer, hold, release and recovery. During grip derive prop transform from hand or solve hand against prop, never competing independent tracks. For two hands use shared prop state and validate both contacts. Avoid finger penetration except intentional soft-pad compression. Use contact residuals in world units; if unreachable change pose or blocking, do not stretch fingers. Use occlusion masks so digits wrap around handles and objects.
## Specific actions
Writing: tripod grip as appropriate, pen tip follows authored stroke on paper, wrist and fingers coordinate; do not reveal text independently of visible pen. Typing: key targets, press/release and hand repositioning; synchronize key sounds. Drinking: cup handle or body grip, wrist rotation, rim contact and release. Tool use: grip and force direction consistent with tool and task. Touchscreen: fingertip contact and UI response aligned. Adapt detail to framing without hiding a narratively important contact.
## Verification
Test open hand, fist, pinch, pointing, palm/back/side views, grip and release, writing and two-hand handoff. Check digit count accounting for occlusion, thumb side, joint continuity, stable identity, contour intersections, contact drift and prop penetration. Inspect close crops, consecutive contact frames and actual normal-speed playback with sound. Record defects and root-cause repairs; no artistic PASS from stills alone. Use deterministic frame evaluation and scale-aware tolerances declared before testing.
## Original benchmark
A clothed adult writes a note, picks up a handled cup, types a short message and hands the cup to another adult. Compare generic mitten/segmented fingers against pose-dependent contours and object-specific grip anchors with identical framing and timing. Measure contact residual, silhouette readability, naturalness, render time and cost. NOT_RUN.
## Research
arlinamid/draw-better-svg plugins/draw-better-svg/skills/draw-better-svg/references/joints-and-faces.md blob 3eee10fd27ea74d30da1f378957544420816b7c2 and SKILL2D S23 inspected. Independently adapt knuckle landmarks, finger articulation and contact constraints. Reject upstream 3D skeleton, ray marching and fixed anatomical ratios. Independent hand anatomy and external skill comparison, license verification and actual benchmark pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Model the palm, thumb opposition, finger curl, and object occlusion around explicit grip anchors. Compare the released, first-contact, loaded, and transfer poses at the same camera scale; hand silhouette and prop motion must agree through the complete interval.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S20 anatomy, S23 rig, S37 object geometry and S22 intent.
- Proposed writes: hand contours, grip anchors and release events.
- Coordinate with: S08/S29/S17/S41.
- Invariant: One shared prop transform and ownership transition; occluded digits need not be visible.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Separate palm, digits, nails and joints; test opposition, grip contact, foreshortening and release. Actual integrated benchmark NOT_RUN.
