---
name: professional-human-anatomy-artist
description: Construct anatomically convincing original human figures using pose-dependent 2D vector geometry and individualized proportions.
---
# P02 / S20 Human Anatomy Artist — draft 0.1
Extend S06 character artist and S08 animator; not a replacement. Full-code 2D, no 3D models, external visual assets or new engine. Economical models first, no artificial token or revision ceilings.
## Individual construction
Define character-specific stature, head size, shoulder and pelvis widths, torso and limb lengths, hand and foot sizes, build, age, posture and asymmetry. Store neutral front, profile and three-quarter landmarks and silhouette references as original code. Ratios are starting estimates, not universal human standards. Preserve identity while changing pose, clothing and perspective.
## Anatomical masses
Construct cranium, jaw, neck, ribcage, pelvis and limbs as coherent 2D contour masses. Neck connects into trapezius and clavicles; shoulder cap flows into upper arm rather than a plugged circle. Distinguish chest contour from arm overlap and armpit fold. Elbow preserves bony outer landmark while inner soft tissue compresses. Forearm tapers toward wrist with asymmetric contour. Hip connects pelvis to thigh; knee preserves patella and condyle landmarks, posterior fold changes with bend. Shin and calf have distinct contours; ankle and heel support foot wedge. Hands use palm, thumb opposition and articulated fingers, not uniform tubes. Avoid imposing sex-based contour stereotypes.
## Pose-dependent geometry
For each limb segment define local axis from proximal to distal landmark, perpendicular normal and cross-section widths at normalized positions. Construct left/right boundary points from axis plus signed normal offsets, with independent width profiles and cubic Bezier tangents. Guard zero-length projected segments; use authored foreshortened silhouettes instead of division by zero. At joints recompute outer and inner contours from bend direction, overlap, compression and visible landmarks. Do not simply rotate disconnected capsules. Use masks or continuous union contours where appropriate; preserve silhouette and internal seams. For toward-camera poses use authored view-specific contours and explicit overlap order, not a 3D skeleton. Morph only compatible path topology; otherwise use pose-specific redraw and controlled transition.
## Gesture and support
Use [S23](../professional-anatomical-rigging-specialist/SKILL.md) for joint-transform and IK mathematics and S29 for body mechanics; this section addresses anatomical shape and visible support cues.
Establish line of action, ribcage/pelvis orientation, supporting foot or seat, projected center of mass and intended motion. Static balance is a useful check, not a universal constraint for dynamic motion. Coordinate shoulder elevation, pelvis tilt, spine curvature and counterbalance with actual action. Clothing follows anatomy without tracing every muscle; maintain garment volume and folds at compression and tension regions.
## Proof
Create original code-generated front/profile/three-quarter sheets and standing, sitting, reaching, walking and crouching poses. Inspect silhouette, grayscale, close crop and actual moving footage. Test shoulder raise, elbow flexion, knee bend, crossing limbs and foreshortening; choose angles relevant to action rather than fixed quotas. Check contour tangency, gaps, self-intersection, identity, contact drift and occlusion. Compare neutral and posed landmarks; do not confuse projected length with actual limb length. Diagnose and repair defects locally, retest neighboring frames. No artistic PASS without actual render and review.
## Benchmark
Two distinct clothed adults with different builds enter a cafe, sit and reach for cups. Compare disconnected capsule baseline against pose-dependent contours using identical timing, camera and palette. Inspect shoulder/armpit, elbows, knees, hands, weight and identity at normal speed. Record model, time, cost and actual evidence. NOT_RUN.
## Research
arlinamid/draw-better-svg plugins/draw-better-svg/skills/draw-better-svg/references/joints-and-faces.md blob 3eee10fd27ea74d30da1f378957544420816b7c2 inspected. Independently adapt landmark preservation, asymmetric contour rhythm and pose sheets. Reject upstream 3D skeleton, ray marching, fixed ratios and gender stereotypes. License file verification and additional independent anatomy reference comparison pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Construct the pose silhouette around ribcage, pelvis, joint landmarks, and support before adding internal anatomy. Test transitions where limbs cross or foreshorten; repair topology and occlusion at the pose source rather than stretching a single neutral drawing.

## Projection and style control
Separate anatomy landmarks from their 2D projection. Build rib cage, pelvis, shoulder girdle, limbs, hands, feet and facial planes as overlapping volumes; use cross-contours, occlusion and perspective convergence to track rotation. Foreshortening changes projected length and overlap, not the physical bone. Create pose-specific silhouette corrections at extreme views instead of mechanically preserving a front-view outline. Adapt visible anatomical detail to style, scale, lighting and audience: a simplified design must remain coherent rather than anatomically noisy.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S06/S30 identity, S08 pose, S23 constraints and S29 support.
- Proposed writes: anatomical landmarks, pose-dependent contours and deformation constraints.
- Coordinate with: S21/S25/S26/S27/S08.
- Invariant: Preserve individual physical dimensions independently of projected lengths; coordinate joint contours with actual support and occlusion.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Separate skeletal, muscular, tendon, fat, soft tissue and skin geometry. Model individualized sex, age, chest, pelvis, groin, body composition, pregnancy, postpartum and lactation with age-appropriate nonsexual anatomy. Validate landmarks, seams and pose-dependent contours. Actual integrated benchmark NOT_RUN.

## Research-driven refinement R01
See [source register and benchmark](../../research/asset2d/R01_ANATOMY_AND_RIGGING.md). Separate bone landmarks from muscle contour and soft-tissue envelopes. Store individual morphology parameters independently; recompute support and contour under pose, not global scaling. Pregnancy and lactation states require individual variation and nonsexual anatomical reference. Sources R01-01/02. Actual benchmark NOT_RUN.
