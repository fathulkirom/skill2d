---
name: professional-facial-expression-artist
description: Construct and animate original expressive human faces with consistent identity, gaze, speech and motivated acting in full-code 2D.
---
# S21 Professional Facial Expression Artist — draft 0.1
Extend S06, S08 and S20. Use original SVG/Canvas/TypeScript geometry, existing Remotion/FFmpeg, no 3D models or generated imagery. Economical models first, no artificial token or revision ceilings.
## Identity and view construction
Use S20 for general anatomical construction and S30 for canonical identity; this skill specializes head-local expression, gaze and speech rather than independently redefining proportions. Define individual cranium, jaw, cheek, chin, brow, eye spacing, nose, lips, ears, hairline and asymmetries in head-local coordinates. Author front, three-quarter and profile contour/landmark sets, with pitch variants as needed. Preserve identity across expression and lighting. Use view-specific 2D curves, occlusion and controlled interpolation between compatible path topologies; redraw incompatible silhouettes. Do not uniformly squash a frontal face into profile. Far eye and cheek visibility change with viewpoint; nose remains attached to face; jaw and neck maintain continuity.
## Expression and acting
Start with character intention, stimulus, attention, emotional change and suppression or display. Independently control brow inner/outer elevation, lid aperture, cheek compression, nose crease, lip corners, lip tension, jaw opening and chin deformation. Use action-unit-inspired controls as descriptive geometry, not a diagnostic emotion classifier. Expressions can be asymmetric, mixed and subtle; do not assign universal facial signatures to emotions. Coordinate onset, hold, release and reaction with body gesture and shot scale. Use character-specific baseline and shared stimulus/knowledge timing; distinguish spoken words from internal thought and offscreen narration. Preserve intentional face-body contradictions and avoid competing expression tracks. Avoid constant micro-motion or mandatory smiling.
## Gaze and blinking
Choose a world target and map it to head-local eye direction for the current view. Constrain iris and pupil within eyelid aperture using masks; preserve iris size and coherent binocular direction. Author gaze shifts, fixation, eyelid following and occasional motivated blinks. Do not randomize each frame or enforce fixed blink frequency. For closure interpolate upper/lower lid contours toward a shared contact curve, then reopen; prevent iris leakage and abrupt eye disappearance. Use seeded or authored event timing.
## Speech and mouth
Consume S17 alignment records in their declared source/master sample domain and map through I02/S14 to presentation time. S21 specializes visual articulation and coarticulation; preserve alignment uncertainty and distinguish audible phoneme onset from anticipatory mouth movement. Do not create a competing speech clock.
Use actual approved audio and measured phoneme intervals where available; distinguish estimated timing. Map language-appropriate phonemes to visual mouth families, including closed lips for bilabials, lip-to-teeth contact, rounded and open vowels. Coarticulate across adjacent sounds using weighted curves, preserve closures and natural pauses. Separate jaw motion, lip shape and teeth/tongue visibility; clip interior to mouth aperture. Do not animate every syllable with identical opening or regenerate locked audio. Indonesian pronunciation must be reviewed against actual audio. Silent narrated characters need no lip sync unless they visibly speak.
## Implementation and proof
Store neutral landmarks and compatible expression deltas in local units; for compatible controls p=p0+sum(w_i*d_i), constrain conflicting combinations and recompute dependent contours. Use pose-specific corrective shapes for large expressions, unique masks, deterministic frame-derived timing and stable layer ownership. Test neutral, subtle reaction, mixed emotion, gaze shifts, blink, speaking and head turn in actual rendered footage. Inspect close-ups and normal speed with sound, check landmark drift, eye clipping, jaw continuity, mouth closure and identity. Mark perceptual checks NOT_RUN if unavailable; repair and retest without fixed iteration limits.
## Original benchmark
Two distinct adults converse in a cafe. One notices an unexpected message, shifts gaze, suppresses a smile, speaks a short Indonesian line and turns toward the other. Compare generic mouth/eyebrow animation against motivated facial performance with identical audio and framing. Assess identity, readability, naturalness and sync. NOT_RUN.
## Research
arlinamid/draw-better-svg plugins/draw-better-svg/skills/draw-better-svg/references/joints-and-faces.md blob 3eee10fd27ea74d30da1f378957544420816b7c2 and motion.md blob cee68b2beb5ceda08b94408f41e5d88f9692653f inspected in part. Independently adapt head-local landmarks, view-dependent visibility and coordinated motion. Reject 3D skeleton/ray marching, fixed facial ratios, compulsory smile and logo-motion timing quotas. Additional independent facial acting references, license verification and comparative benchmark pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Tie eye, brow, lid, cheek, and mouth changes to the stimulus and the character's chosen response, allowing different onset and recovery times. Compare consecutive close frames for shape changes and hold a neutral listening pose as a control against constant expression.

## Expression construction across styles
Build expressions from acting intent and facial anatomy: brow, lids, gaze, cheeks, muzzle/nose region, jaw and mouth coordinate as a coherent action. Make a neutral baseline and distinct emotional extremes, then test transitions and three-quarter/profile projection. For simplified or anime designs, control graphic eye/mouth symbols without losing the character's facial identity; for rendered styles, preserve planes and light response. Avoid one-size eyebrow/mouth presets and expression changes that merely swap symbols while head and body stay emotionally inert.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S30 identity, S03/S22 acting intent, S17 measured speech.
- Proposed writes: head-local expression, gaze and viseme tracks.
- Coordinate with: S08/S20/S28/S13.
- Invariant: Gaze follows shared target; speech timing cannot overwrite locked audio; expression is not an emotion classifier.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Separate eyes, lids, iris, brows, cheeks, nose, lips, jaw, teeth and tongue; test expressions and visemes without identity drift. Actual integrated benchmark NOT_RUN.

## Research-driven refinement R01
See [source register and benchmark](../../research/asset2d/R01_ANATOMY_AND_RIGGING.md). Maintain independent facial drawing substitutions indexed by view and expression. Interpolate only compatible paths; redraw occluded features and preserve eye/jaw landmarks. Sources R01-05/06. Actual benchmark NOT_RUN.
