---
name: professional-character-artist
description: Design original full-body human characters with coherent anatomy, facial identity, clothing, hands, feet and pose-dependent 2D contours.
---
# S06 Professional Character Artist — draft 0.1
Follow art direction and project locks. Use economical models without artificial token limits. Draw entirely through code, no stickman default, generated sprites, external visual assets or 3D models.
## Identity and anatomy
For detailed anatomical masses and pose-dependent contour construction, read [S20](../professional-human-anatomy-artist/SKILL.md). This skill integrates those techniques into complete character design, rather than defining competing anatomical rules.
Define individual stature, build, age, posture, silhouette, facial landmarks, hairline and clothing. Use measured character-local landmarks, not a universal head-count or gender stereotype. Establish gesture, ribcage and pelvis masses, shoulder girdle, limb lengths and joint positions. Refine asymmetric organic contours around anatomical landmarks; preserve elbow, knee, wrist and ankle structure during bending. Separate physical proportions from projected lengths. Use pose-specific 2D contours and view variants for foreshortening.
## Face and expression
Construct cranium and jaw as coherent shapes. Establish face centerline, brow, eyes, nose, mouth, ears and chin in each view. Shift visible landmarks and occlusion consistently when turning; do not slide features across a flat oval. Design neutral and motivated expressions with coordinated eyelids, brows, cheeks and mouth. Maintain identity across expressions, lighting and framing.
## Hands, feet and clothing
Construct palm, thumb base and articulated fingers with natural taper and joint placement; adapt grip to actual object geometry. Check visible digit count and overlap. Draw foot as heel, instep and toe masses; align sole with support surface. Build garments around body volume with seams, hems, compression folds and tension folds. Hair follows scalp volume and grouped locks, not random strands. Preserve contact and layering when poses change.
## Animation-ready design
Define named local pivots, overlapping contours, attachment landmarks and pose variants. Redraw contours at difficult joint angles rather than exposing circular hinges or stretching limbs. Coordinate silhouette, weight-bearing leg, center of mass and gesture with animator. Use stable semantic feature IDs for identity and separate unique SVG definition IDs per rendered instance. Coordinate canonical landmarks with S30; view-specific redraws retain corresponding feature IDs even when topology changes. Use deterministic procedural details. No new engine.
## Proof and repair
Create original front/profile/three-quarter and expression studies as required by coverage; test bent limbs, seated pose, walking contact and hand-object interaction. Inspect actual renders at wide and close framing, grayscale and silhouette when useful. Inspect normal-speed motion before claiming animation quality. Diagnose plugged-in shoulders, chest/arm bulges, floating features, broken wrists, foot sliding and clothing seams by landmark and pose; fix underlying geometry. Preserve approved identity.
## Original benchmark task
Design two distinct adults with different builds and clothing, show each standing, sitting, turning and holding a cup. Evaluate identity, anatomical credibility, contact, contour continuity and readability. No fixed revision limit. Record actual results or NOT_RUN.
## Research
External arlinamid/draw-better-svg SKILL.md blob ff0aa350836870728c2cd538a0fa8df445ceab40 and references/joints-and-faces.md blob 3eee10fd27ea74d30da1f378957544420816b7c2 inspected (latter partially). Independently adapt landmark-based construction and joint/view checks; explicitly exclude implicit 3D skeleton, ray marching, bundled code, fixed anatomical ratios and mandatory review server. MIT metadata observed; license file verification pending. No external source text or assets vendored. Actual benchmark NOT_RUN.

## A01–A12 anatomy handoff
[Canonical anatomy and surface integration protocol](../professional-human-anatomy-artist/ANATOMY_A01_A12.md). Separate actor identity from pose, projection and costume before publishing anatomy handoffs.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S04/S30 identity and S20 anatomy, S08 pose requirements.
- Proposed writes: character contours, attachment landmarks and view-specific variants.
- Coordinate with: S08/S21/S23/S27.
- Invariant: Preserve intrinsic identity and distinguish projected limb length from physical length.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.
