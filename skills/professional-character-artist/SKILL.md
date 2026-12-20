---
name: professional-character-artist
description: Design original full-body human characters with coherent anatomy, facial identity, clothing, hands, feet and pose-dependent 2D contours.
---
# S06 Professional Character Artist — draft 0.1
Follow art direction and project locks. Use economical models without artificial token limits. Draw entirely through code, no stickman default, generated sprites, unlicensed external assets or 3D models.
## Identity and anatomy
For detailed anatomical masses and pose-dependent contour construction, read [S20](../professional-human-anatomy-artist/SKILL.md). This skill integrates those techniques into complete character design, rather than defining competing anatomical rules.
Define individual stature, build, age, posture, silhouette, facial landmarks, hairline and clothing. Use measured character-local landmarks, not a universal head-count or gender stereotype. Establish gesture, ribcage and pelvis masses, shoulder girdle, limb lengths and joint positions. Refine asymmetric organic contours around anatomical landmarks; preserve elbow, knee, wrist and ankle structure during bending. Separate physical proportions from projected lengths. Use pose-specific 2D contours and view variants for foreshortening.
## Face and expression
Construct cranium and jaw as coherent shapes. Establish face centerline, brow, eyes, nose, mouth, ears and chin in each view. Shift visible landmarks and occlusion consistently when turning; do not slide features across a flat oval. Design neutral and motivated expressions with coordinated eyelids, brows, cheeks and mouth. Maintain identity across expressions, lighting and framing.
## Hands, feet and clothing
Construct palm, thumb base and articulated fingers with natural taper and joint placement; adapt grip to actual object geometry. Check visible digit count and overlap. Draw foot as heel, instep and toe masses; align sole with support surface. Build garments around body volume with seams, hems, compression folds and tension folds. Hair follows scalp volume and grouped locks, not random strands. Preserve contact and layering when poses change.

At final camera scale, keep one authoritative palm silhouette and test the negative spaces between the visible digits. Overlapping duplicate palm contours can merge into a mitten-like mass; adding more creases does not repair that silhouette. Let the view occlude fingers that should be hidden. If a reach or grip is not required by the story and remains ambiguous at the intended framing, choose a motivated resting pose or hide the hand behind an existing support instead of inventing a prop interaction. Recheck the sleeve-to-wrist connection and contact shadow in the actual composite.
## Animation-ready design
Define named local pivots, overlapping contours, attachment landmarks and pose variants. Redraw contours at difficult joint angles rather than exposing circular hinges or stretching limbs. Coordinate silhouette, weight-bearing leg, center of mass and gesture with animator. Use stable semantic feature IDs for identity and separate unique SVG definition IDs per rendered instance. Coordinate canonical landmarks with S30; view-specific redraws retain corresponding feature IDs even when topology changes. Use deterministic procedural details. No new engine.
## Proof and repair
Create original front/profile/three-quarter and expression studies as required by coverage; test bent limbs, seated pose, walking contact and hand-object interaction. Inspect actual renders at wide and close framing, grayscale and silhouette when useful. Inspect normal-speed motion before claiming animation quality. Diagnose plugged-in shoulders, chest/arm bulges, floating features, broken wrists, foot sliding and clothing seams by landmark and pose; fix underlying geometry. Preserve approved identity.
## Original benchmark task
Design two distinct adults with different builds and clothing, show each standing, sitting, turning and holding a cup. Evaluate identity, anatomical credibility, contact, contour continuity and readability. No fixed revision limit. Record actual results or NOT_RUN.
## Research
External arlinamid/draw-better-svg SKILL.md blob ff0aa350836870728c2cd538a0fa8df445ceab40 and references/joints-and-faces.md blob 3eee10fd27ea74d30da1f378957544420816b7c2 inspected (latter partially). Independently adapt landmark-based construction and joint/view checks; explicitly exclude implicit 3D skeleton, ray marching, bundled code, fixed anatomical ratios and mandatory review server. MIT metadata observed; license file verification pending. No external source text or assets vendored. Actual benchmark NOT_RUN.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Give each character a small set of stable recognition landmarks and a range of pose-specific contour changes. Compare front, three-quarter, profile, and emotional extremes at matched scale; preserve identity while allowing asymmetry and expression to respond to action.

## Style-specific design construction
Start from story, temperament, material life and movement needs. Use anatomy as a structural reference for human characters, then deliberately stylize proportions and contours under the selected style; for non-human characters derive anatomy, locomotion and expression from species/function rather than forcing a human skeleton. Design silhouette with masses and negative spaces, not a chain of primitives. Establish value grouping, color relationships, line weight/quality, surface rendering, costume logic and recognizable asymmetry. Keep front, side, three-quarter, back, expression, hand/foot and action sheets mutually consistent while allowing drawn-view corrections where projection changes the contour.

For anime, graphic, naturalistic and hand-drawn looks, independently decide head-to-body proportion, eye simplification, line economy, facial planes, hair clump rhythm, costume folds, shading model and motion exaggeration. A rig-friendly design may need separated layers and deformation-safe overlaps; a hand-drawn design may need pose-specific redraws and contour simplification. Neither production method defines the artistic default.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S04/S30 identity and S20 anatomy, S08 pose requirements.
- Proposed writes: character contours, attachment landmarks and view-specific variants.
- Coordinate with: S08/S21/S23/S27.
- Invariant: Preserve intrinsic identity and distinguish projected limb length from physical length.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Build independent facial and body components, assemblies and ready-to-use characters. Require static artistic approval before rigging; preserve identity across views. Actual integrated benchmark NOT_RUN.

## Research-driven refinement R01
See [source register and benchmark](../../research/asset2d/R01_ANATOMY_AND_RIGGING.md). Create story-driven silhouette alternatives, expression and pose sheets before committing component topology. Approve identity across views before rigging. Sources R01-03/05. Actual benchmark NOT_RUN.

## Research-driven refinement R02–R03
See [research and proof plan](../../research/asset2d/R02_R03_COMPARATIVE_ANATOMY_CHARACTER_DESIGN.md) and [Asset2D contract](../../integration/ASSET2D_V2.md). For nonhuman characters define species-specific axial skeleton, limb topology, support surfaces, joint limits, coat/feather/scale layers and independent appendages. For fantasy creatures define plausible support and propulsion rather than reusing human anatomy. Create silhouette alternatives, lineup, turnaround, action and expression sheets before final component topology. Actual benchmark NOT_RUN.
