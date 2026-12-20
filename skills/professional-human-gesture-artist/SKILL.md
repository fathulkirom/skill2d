---
name: professional-human-gesture-artist
description: Direct and implement expressive human posture, gesture and nonverbal acting through original full-code 2D animation.
---
# S22 Professional Human Gesture Artist — draft 0.1
Extend S03, S08, S09, S20 and S21. Existing Remotion/FFmpeg, original SVG/Canvas/TypeScript; no new engine, 3D models or unlicensed external assets. Economical models first without artificial token or revision ceilings.
## Performance intent
For each beat identify character objective, stimulus, knowledge, relationship, attention, physical constraints and change. Select observable behavior rather than a generic emotion preset. Consider restrained, expressive and deliberately ambiguous alternatives. Culture, individual habits, disability and context affect gesture; never infer personality, deception or emotion with certainty from posture alone.
## Pose and gesture
Build line of action, head orientation, shoulder and pelvis relationship, spine curvature, support contacts and hand silhouette. Use asymmetry when motivated, not as a universal rule. Distinguish illustrative, conversational, self-directed, instrumental and conventional gestures. For each gesture choose preparation, meaningful stroke or contact, optional hold and recovery; phases may overlap or be omitted naturally. Align communicative emphasis to actual speech or reaction rather than every word. Hands and gaze can lead, follow or contradict speech intentionally.
## Body mechanics and implementation
Author local joint landmarks and pose-specific contours. Use [S29](../professional-body-mechanics-specialist/SKILL.md) for center-of-mass and support calculations with documented segment masses. Check gravity projection in physical coordinates, not screen center; use the same body/load system as other action specialists. This is a heuristic, not a dynamic balance solver. During stepping, reaching and leaning allow momentum and changing support. Preserve foot/seat contact and prop ownership. Use constrained interpolation of joint angles, root path and contact anchors, with corrective contours and explicit occlusion. Derive timing from canonical frame clock. For rest-to-rest gestures consider smoothstep or minimum-jerk curves, but preserve deliberate abruptness and nonzero velocity at continuing joins. Avoid uniform easing, identical loops and random limb jitter.
## Interaction and continuity
Use the shared narrative event and actor-specific knowledge, not a common emotional clock. Listeners may anticipate, misunderstand, conceal or react later when justified; coordinate facial and body cues without forcing synchronous peaks. Track each actor independently: gaze target, listening, turn-taking, reaction latency, personal distance, reach and physical contact. Coordinate two-person handoff via shared prop world anchor and ownership transition. Respect individual movement range and established characterization. Stillness, hesitation and incomplete gestures may convey more than constant movement. Preserve pose, velocity, gaze and support state across cuts unless motivated discontinuity.
## Evidence and repair
Render silhouette/key pose studies and actual continuous footage. Review muted for readability, with audio for timing, and consecutive frames for contact and contour defects. Check support drift, reach, joint continuity, unintended clipping, repeated gesture patterns and audience comprehension. Use matched alternatives and record observed defects, root cause and retest. Do not infer artistic PASS from pose sheets alone; mark unavailable playback NOT_RUN.

At the intended framing, distinguish the gesture's purpose before exposing the hand. If the beat has no hand-object action, a quiet hand hidden by the table or resting with clear support may be more readable than a staged reach. Keep one palm contour, use only the digits visible from the chosen view, and repair silhouette or blocking before layering extra finger lines. Verify sleeve continuity and table contact in the composite.
## Original benchmark
Two adults at a cafe: one asks a difficult question, the other pauses, shifts weight, looks away, begins a gesture then withdraws it, and passes a cup. Compare generic synchronized gestures against motivated individual performances with identical dialogue and framing. Evaluate readability, contact, identity, timing and naturalness; record model, cost and time. NOT_RUN.
## Research
WORLD-EXPLAINED .agents/skills/professional-animation-director/references/playbook.md at cfeebda5601caa1227567012e7bfa55c6d535e55 and arlinamid/draw-better-svg plugins/draw-better-svg/skills/draw-better-svg/references/motion.md blob cee68b2beb5ceda08b94408f41e5d88f9692653f inspected. Independently adapt motivation, silhouette, contact and overlapping action. Reject fixed lag, amplitude, loop and pose quotas. Additional independent gesture research, license verification and comparative benchmark pending; no upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Separate gesture preparation, decisive action, contact or emphasis, and recovery, while allowing overlap when the intention continues. Keep each actor's gaze and reaction timing independent; stillness, withdrawal, or a failed gesture may be the clearest choice.

## Gesture and pose-sheet review
Read the action first as a single line of force and balanced masses, then construct anatomy and clothing. Separate primary gesture from secondary detail; use asymmetry, compression, extension and counterpose to express intent. Compare a pose in silhouette at thumbnail scale, with facial features removed, and in the final rendering. A pose sheet should contain narrative extremes and transitions, not repeated neutral stances. Maintain believable support and leave negative space around hands, face and held objects.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S03 objective, S21 gaze, S29 support and S17 cues.
- Proposed writes: gesture poses, reaction timing and interaction proposals.
- Coordinate with: S08/S23/S25/S24.
- Invariant: Independent actor intent shares contact and ownership events; stillness is valid.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Create reusable gesture assets with semantic intent, hand shapes, gaze, support and timing; adapt to character identity and shot. Record exact dependencies, source, states and actual visual evidence; integrated benchmark NOT_RUN.
