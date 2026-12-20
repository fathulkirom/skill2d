---
name: professional-anatomical-rigging-specialist
description: Implement original planar character articulation, FK/IK, corrective contours and contact constraints for cinematic full-code 2D.
---
# S23 Professional Anatomical Rigging Specialist — draft 0.1
Extend S06, S08, S20–S22. Use existing Remotion/FFmpeg and original SVG/Canvas/TypeScript. No 3D models, new engine, external visual assets or artificial token/revision ceilings. Choose shot-specific rig, pose redraw or hybrid according to artistic need.
## Coordinate and hierarchy contract
Declare world, character-root, parent-joint, local geometry and screen spaces; units, axis orientation, handedness and angle convention. Store rest transforms, stable joint IDs, parent links, limb lengths and character-specific limits. Compose parent transforms before child transforms; keep camera outside the rig. Reject cycles, nonfinite inputs and accidental double transforms. Separate skeleton controls from visible anatomy; bones are mathematical 2D guides, not rendered stick figures.
## Forward and inverse kinematics
For planar two-link FK with root R, lengths a,b>0, relative angles q1,q2, elbow E=R+a*(cos(q1),sin(q1)), endpoint H=E+b*(cos(q1+q2),sin(q1+q2)). For target T, report residual for unreachable targets rather than stretch bones. Let dRaw=norm(T-R) and dSolve=clamp(dRaw,abs(a-b),a+b). For dRaw>epsilon and nonsingular configuration, c=clamp((dSolve*dSolve-a*a-b*b)/(2*a*b),-1,1), q2=branch*acos(c), q1=atan2(Ty-Ry,Tx-Rx)-atan2(b*sin(q2),a+b*cos(q2)). Measure residual against original T, not the clamped target. For zero target direction or folded singularity use authored preferred direction/pose and explicit fallback. Preserve bend branch through motion; unwrap angles and avoid flips near extension. Joint limits may invalidate analytic solution; solve constrained target or adjust root/pose with residual reporting. Never silently clamp angles and claim exact contact. Multi-joint chains may use bounded CCD/FABRIK or authored poses; validate convergence and limits.
## Deformation and view
Use local landmarks, asymmetric cross sections and pose-dependent Bezier contours. Recompute elbow/knee inner compression and outer silhouette, shoulder/armpit and hip continuity. Optional planar weighted deformation uses normalized weights and consistent rest-to-pose transforms; correct collapse or pinching with authored shapes. Maintain clothing volume, seams, masks and layer ownership. Foreshortening uses view-specific 2D pose geometry and explicit occlusion; do not treat projected segment length as physical length or use a 3D skeleton. Blend only compatible topology; avoid ghost limbs.
## Contact and switching
Define world anchors for foot plant, seat, hand grip and prop ownership. Convert targets into rig coordinates using inverse root transform, not camera coordinates. For FK/IK transitions match endpoint and joint pose first; blend compatible angles or solve a continuous target trajectory and verify residual. Preserve contact during hold, release explicitly, coordinate two-hand constraints and root movement. If constraints conflict, jointly reconcile grip, support, pose and prop state under I06. Prioritize narrative-critical contacts only among feasible authorized alternatives; report residuals and unresolved constraints. Never silently relax locked contacts or anatomy. Do not reset branch or pose at shot joins.
## Verification
Test analytic FK/IK roundtrip on reachable targets, unreachable inner/outer targets, zero distance, equal lengths, near extension, angle wrap, branch continuity, mirrored poses and joint limits. Measure endpoint residual and limb length in rig space with scale-aware tolerance chosen before test. Test random-access determinism, contact under moving camera, masks and contours. Render actual close and wide footage; review normal speed with audio and consecutive frames at contact and switching. No artistic PASS from numerical tests alone. Repair root cause and retest neighboring ranges.
## Original benchmark
Clothed adult reaches for cup, grips it, lifts it, turns, sets it down and sits. Compare FK-only authored pose, constrained IK and hybrid corrective contours with identical camera and timing. Measure residual, contour defects, naturalness, render time and cost. NOT_RUN.
## Research
arlinamid/draw-better-svg plugins/draw-better-svg/skills/draw-better-svg/references/motion.md blob cee68b2beb5ceda08b94408f41e5d88f9692653f and SKILL2D S20 inspected. Independently derive planar FK/IK and contact constraints; reject fixed sample counts, CSS-only workflow and 3D skeleton. Independent external rigging skill comparison and license verification pending; no upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Use one authoritative joint and contact solution for the visible action, then derive secondary contours from that solution. Record unreachable constraints and solve the staging, grip, or camera before accepting limb stretch or a hand that floats beside a prop.

## Rig topology by design and style
Choose pivots, cut lines, mesh regions and redraw zones only after approved turnarounds and deformation tests. Rigging must preserve volume, contour rhythm, costume overlap, facial planes and identity through compression, stretch, profile, foreshortening and contact. Separate independent deformation controls from semantic pose intent. Define where a cutout rig is sufficient, where mesh deformation earns its complexity, and where a hand-drawn replacement is superior. Evaluate neutral, extreme, contact and silhouette poses; inspect seams, pinching, texture sliding and hidden gaps.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S20 landmarks, S08 poses, S29 support and S37 anchors.
- Proposed writes: planar joint transforms, constraint residuals and corrective contours.
- Coordinate with: S24/S25/S26/S27.
- Invariant: Resolve targets in rig/world coordinates, not camera space; report unreachable constraints.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Use versioned landmarks, pivots, constraints and deformation contracts; test component compatibility and pose-specific redraw. Actual integrated benchmark NOT_RUN.

## Research-driven refinement R01
See [source register and benchmark](../../research/asset2d/R01_ANATOMY_AND_RIGGING.md). Separate rigid endpoint transforms from deformable segments. Given endpoint p and tangent t, attach hand via translate(p) rotate(atan2(t.y,t.x)) with its local wrist pivot; do not inherit limb mesh distortion. Use drawing swaps for incompatible topology. Sources R01-05/06/07. Actual benchmark NOT_RUN.

## Research-driven refinement R02–R03
See [research and proof plan](../../research/asset2d/R02_R03_COMPARATIVE_ANATOMY_CHARACTER_DESIGN.md) and [Asset2D contract](../../integration/ASSET2D_V2.md). Define species-specific parent graph, joint axes, limits and contact anchors; quadrupeds require separate fore/hind limb chains and scapular motion. Validate endpoint contact and view-specific redraw; do not force human rig reuse. Actual benchmark NOT_RUN.
